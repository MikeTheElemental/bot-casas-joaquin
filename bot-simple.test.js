import { chooseMoves } from './bot-simple.js';

const state = {
  jugador: 'A',
  dado: 2,
  tablero: Array.from({ length: 10 }, () => Array(10).fill(''))
};
state.tablero[0][0] = 'A1';
state.tablero[9][9] = 'B1';
state.tablero[0][3] = 'N';
state.tablero[5][5] = 'N';
state.tablero[7][7] = 'N';
state.tablero[2][8] = 'N';
state.tablero[8][2] = 'N';

const moves = chooseMoves(state);
if (Object.keys(moves).length !== 1 || !['N', 'S', 'E', 'O'].includes(moves.A1)) {
  throw new Error(`Jugada inválida: ${JSON.stringify(moves)}`);
}
console.log('Prueba del bot OK:', moves);
