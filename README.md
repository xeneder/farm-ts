# Farm TS

A small farming game on HTML5 canvas, written in plain JavaScript and bundled with webpack.

## Getting started

Requires Node.js 22.15 or newer.

```sh
npm install
npm start
```

The game opens at http://localhost:9000.

`npm run build` puts a production build into `dist`.

## How to play

- Click ripe wheat to harvest it.
- Click a cow or a chicken to feed it one wheat. Fed animals produce milk and eggs, hungry ones stop.
- Sell milk for $5 and eggs for $2.
- With enough money ($30 for a cow, $10 for a chicken, $5 for wheat), click a command on the left, then a cell on the field to place it.

Placing something on an occupied cell replaces what was there.

## Project structure

```
src/
  actors/   cows, chickens, wheat and other sprites
  assets/   spritesheet
  core/     game loop, canvas and spritesheet
  styles/   page styles
  index.html
  main.js
```

## License

CC BY-NC-ND
