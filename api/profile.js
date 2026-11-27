export default function handler(request, response) {
  if (request.method !== 'GET') {
    return response.status(405).json({ error: 'Método no permitido' });
  }

  return response.status(200).json({
    name: 'Bot Casa Cercana',
    colors: ['#2563eb', '#93c5fd', '#eff6ff']
  });
}
