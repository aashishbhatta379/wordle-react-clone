import React, { useMemo } from 'react';
import useWordle, { scoreGuess } from './hooks/useWordle.js';
import GameBoard from './components/GameBoard.jsx';
import Keyboard from './components/Keyboard.jsx';
import GameModal from './components/GameModal.jsx';

export default function App() {
  const game = useWordle();
  const keyStatuses = useMemo(() => {
    const priority = { absent: 1, present: 2, correct: 3 };
    const statuses = {};
    game.pastGuesses.forEach(guess => scoreGuess(guess, game.solutionWord).forEach((status, i) => {
      const letter = guess[i];
      if (!statuses[letter] || priority[status] > priority[statuses[letter]]) statuses[letter] = status;
    }));
    return statuses;
  }, [game.pastGuesses, game.solutionWord]);

  return <main className="app">
    <header className="header"><button className="help" aria-label="How to play" onClick={() => window.alert('Guess the five-letter word in six tries. Green is correct, yellow is in the word, and gray is absent.')}>ⓘ</button><h1>WORDLE</h1><span className="header-spacer" /></header>
    <p className="instructions">Guess the 5-letter word in 6 tries.</p>
    <GameBoard pastGuesses={game.pastGuesses} currentGuess={game.currentGuess} solutionWord={game.solutionWord} />
    <div className="status-message" aria-live="polite">{game.message}</div>
    <Keyboard onKey={game.handleKey} keyStatuses={keyStatuses} />
    <footer><button className="reset" onClick={game.newGame}>New game</button><span>React Wordle Clone</span></footer>
    <GameModal status={game.gameStatus} solution={game.solutionWord} onNewGame={game.newGame} />
  </main>;
}