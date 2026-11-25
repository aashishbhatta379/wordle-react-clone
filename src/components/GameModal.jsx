import React from 'react';
export default function GameModal({ status, solution, onNewGame }) {
  if (status === 'IN_PROGRESS') return null;
  return <div className="modal-backdrop" role="dialog" aria-modal="true">
    <div className="modal">
      <h2>{status === 'WON' ? 'Brilliant!' : 'Game over'}</h2>
      <p>{status === 'WON' ? 'You found the word.' : 'The correct word was:'}</p>
      <strong className="solution">{solution}</strong>
      <button className="new-game" onClick={onNewGame}>Play again</button>
    </div>
  </div>;
}