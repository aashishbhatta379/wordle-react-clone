import React from 'react';
import Row from './Row.jsx';
import { scoreGuess } from '../hooks/useWordle.js';
export default function GameBoard({ pastGuesses, currentGuess, solutionWord }) {
  return <section className="board" aria-label="Six by five Wordle game board">
    {Array.from({ length: 6 }, (_, i) => {
      const completed = pastGuesses[i];
      return <Row key={i} guess={completed || (i === pastGuesses.length ? currentGuess : '')}
        evaluation={completed ? scoreGuess(completed, solutionWord) : []}
        active={i === pastGuesses.length} />;
    })}
  </section>;
}