# Chessroom - Task 30
A local two-player chess game built with React and plain JavaScript. No chess library is used.

## Run locally
Install Node.js, open this folder in VS Code and run `npm install` followed by `npm run dev`. Open the URL printed in the terminal.

## Play
White moves first. Select a piece and a highlighted destination. Each player has ten minutes. The first move starts the clock. Undo restores the previous position and clock, and pauses the game until resumed or another move is made.

## Design decisions
The board is a 64-element array. The chess engine is separate from the React interface. Legal moves are checked by simulating the move and testing king safety. The interface uses CSS grid and Unicode chess pieces, with no remote assets.

## Limitations
Automatic repetition, fifty-move and insufficient-material draws are not implemented. Timeout is treated as a loss without checking mating material. Timers use browser intervals and can drift in background tabs. Local play needs no network after the app is loaded; no service worker is included.

## Deploy
Import the repository into Vercel, select Vite, use `npm run build` and output directory `dist`. Do not commit node_modules.
