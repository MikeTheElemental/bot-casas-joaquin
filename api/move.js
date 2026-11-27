import { chooseMoves } from '../bot-simple.js';

export default function handler(request, response) {
  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Método no permitido' });
  }

  try {
    const state = typeof request.body === 'string'
      ? JSON.parse(request.body)
      : request.body;

    const moves = chooseMoves(state);
    return response.status(200).json(moves);
  } catch (error) {
    return response.status(400).json({
      error: error.message
    });
  }
}
