import http from 'node:http';
import { fileURLToPath } from 'node:url';

const PORT = Number(process.env.PORT || 3000);
const DIRECTIONS = ['N', 'S', 'E', 'O'];
const DELTA = { N: [-1, 0], S: [1, 0], E: [0, 1], O: [0, -1] };

function positionOf(board, id) {
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      if (board[row][col] === id) return [row, col];
    }
  }
  return null;
}

function move(position, direction, die) {
  const [dr, dc] = DELTA[direction];
  return [(position[0] + dr * die + 10) % 10, (position[1] + dc * die + 10) % 10];
}

function distance(a, b) {
  const rows = Math.abs(a[0] - b[0]);
  const cols = Math.abs(a[1] - b[1]);
  return Math.min(rows, 10 - rows) + Math.min(cols, 10 - cols);
}

function key(position) {
  return `${position[0]},${position[1]}`;
}

function chooseMoves({ jugador, dado, tablero }) {
  const ownIds = tablero.flat().filter(cell => cell.startsWith(jugador));
  const houses = [];
  for (let row = 0; row < tablero.length; row++) {
    for (let col = 0; col < tablero[row].length; col++) {
      if (tablero[row][col] === 'N') houses.push([row, col]);
    }
  }

  const allPositions = new Map();
  for (const id of tablero.flat().filter(Boolean)) allPositions.set(id, positionOf(tablero, id));
  const occupiedByOther = new Set(
    [...allPositions.entries()]
      .filter(([id]) => !id.startsWith(jugador))
      .map(([, position]) => key(position))
  );

  const moves = {};
  const destinations = new Set();

  for (const id of ownIds) {
    const origin = allPositions.get(id);
    const candidates = DIRECTIONS.map(direction => {
      const destination = move(origin, direction, dado);
      const nearestHouse = houses.length ? Math.min(...houses.map(house => distance(destination, house))) : 0;
      const collisionPenalty = occupiedByOther.has(key(destination)) ? 1000 : 0;
      const repeatedPenalty = destinations.has(key(destination)) ? 1000 : 0;
      return { direction, destination, score: nearestHouse + collisionPenalty + repeatedPenalty };
    }).sort((a, b) => a.score - b.score);

    const selected = candidates.find(candidate => !occupiedByOther.has(key(candidate.destination)) && !destinations.has(key(candidate.destination))) || candidates[0];
    moves[id] = selected.direction;
    destinations.add(key(selected.destination));
  }
  return moves;
}

function sendJson(response, status, data) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(data));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let data = '';
    request.on('data', chunk => { data += chunk; });
    request.on('end', () => {
      try { resolve(JSON.parse(data || '{}')); } catch (error) { reject(error); }
    });
    request.on('error', reject);
  });
}

const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);
    if (request.method === 'GET' && url.pathname === '/profile') {
      return sendJson(response, 200, {
        name: 'Bot Casa Cercana',
        colors: ['#2563eb', '#93c5fd', '#eff6ff']
      });
    }
    if (request.method === 'POST' && url.pathname === '/move') {
      const state = await readJson(request);
      return sendJson(response, 200, chooseMoves(state));
    }
    return sendJson(response, 404, { error: 'Ruta no encontrada' });
  } catch (error) {
    return sendJson(response, 400, { error: error.message });
  }
});

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  server.listen(PORT, '127.0.0.1', () => {
    console.log(`Bot Casa Cercana: http://localhost:${PORT}/move`);
  });
}

export { chooseMoves };
