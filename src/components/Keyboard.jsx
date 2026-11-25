import React from 'react';
const rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
export default function Keyboard({ onKey, keyStatuses }) {
  return <div className="keyboard" aria-label="On-screen keyboard">
    {rows.map((row, index) => <div className="key-row" key={row}>
      {index === 2 && <button className="key wide" onClick={() => onKey('ENTER')}>ENTER</button>}
      {row.split('').map(letter => <button key={letter} className={`key ${keyStatuses[letter] || ''}`} onClick={() => onKey(letter)}>{letter}</button>)}
      {index === 2 && <button className="key wide" onClick={() => onKey('BACKSPACE')} aria-label="Backspace">⌫</button>}
    </div>)}
  </div>;
}