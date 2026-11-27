# Bot Casa Cercana

Este proyecto incluye el árbitro de Casas y un bot sencillo para jugar contra él.

## Cómo ejecutarlo

Necesitás **Node.js 22 o posterior**.

En una terminal, iniciá el árbitro:

```bash
npm install
npm start
```

En otra terminal, dentro de la misma carpeta, iniciá el bot:

```bash
npm run start:bot
```

Abrí `http://localhost:3150`, elegí **Bot** para A o B y usá esta URL:

```text
http://localhost:3000/move
```

Podés jugar como humano contra el bot, o elegir el bot para ambos jugadores.

## Estrategia para explicar

1. El árbitro envía al bot el jugador, el dado y el tablero de 10 × 10.
2. El bot busca sus fichas y las casas neutrales marcadas con `N`.
3. Para cada ficha prueba las cuatro direcciones: norte, sur, este y oeste.
4. Calcula cuál destino queda más cerca de una casa. El tablero es circular, por eso al salir por un borde aparece por el borde opuesto.
5. Descarta destinos que choquen con una ficha rival o con otra ficha propia.
6. Devuelve un objeto JSON, por ejemplo `{"A1":"E"}`.

No mueve una ficha paso por paso: el árbitro ya informa el valor del dado y la mueve exactamente esa cantidad. El árbitro sigue siendo el encargado de validar la jugada y decidir si se conquistó una casa.

## Endpoints

- `GET /profile`: informa el nombre y los colores del bot.
- `POST /move`: recibe el estado de la partida y devuelve las direcciones de todas las fichas propias.

## Prueba rápida

```bash
npm run test:bot
npm test
```

## Qué se puede defender oralmente

La idea principal es una estrategia voraz: en cada turno elegimos la opción que parece mejor en ese momento, acercándonos a la casa neutral más cercana. Es simple, rápida y fácil de entender. No calcula toda la partida futura, por lo que puede no ser la estrategia perfecta, pero cumple el protocolo y juega partidas válidas.
