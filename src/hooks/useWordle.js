import { useCallback, useEffect, useState } from 'react';

const WORDS = ['CRANE', 'PLANT', 'BRICK', 'SHORE', 'MANGO', 'TRAIL', 'GHOST', 'FLAME'];

export function scoreGuess(guess, solution) {
  const result = Array(5).fill('absent');
  const remaining = solution.split('');
  // Exact matches are consumed first so repeated letters are scored correctly.
  guess.split('').forEach((letter, i) => {
    if (letter === solution[i]) {
      result[i] = 'correct';
      remaining[i] = null;
    }
  });
  guess.split('').forEach((letter, i) => {
    if (result[i] === 'correct') return;
    const found = remaining.indexOf(letter);
    if (found !== -1) {
      result[i] = 'present';
      remaining[found] = null;
    }
  });
  return result;
}

export default function useWordle() {
  const [solutionWord, setSolutionWord] = useState(() => WORDS[Math.floor(Math.random() * WORDS.length)]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS');
  const [message, setMessage] = useState('');

  const submitGuess = useCallback(() => {
    if (gameStatus !== 'IN_PROGRESS') return;
    if (currentGuess.length !== 5) { setMessage('Enter a 5-letter word'); return; }
    const next = [...pastGuesses, currentGuess];
    setPastGuesses(next);
    setCurrentGuess('');
    setMessage('');
    if (currentGuess === solutionWord) setGameStatus('WON');
    else if (next.length === 6) setGameStatus('LOST');
  }, [currentGuess, gameStatus, pastGuesses, solutionWord]);

  const addLetter = useCallback((letter) => {
    if (gameStatus !== 'IN_PROGRESS') return;
    if (/^[a-z]$/i.test(letter) && currentGuess.length < 5) {
      setCurrentGuess(value => value.length < 5 ? value + letter.toUpperCase() : value);
      setMessage('');
    }
  }, [currentGuess.length, gameStatus]);

  const removeLetter = useCallback(() => {
    if (gameStatus === 'IN_PROGRESS') setCurrentGuess(value => value.slice(0, -1));
  }, [gameStatus]);

  const handleKey = useCallback((key) => {
    if (key === 'ENTER') submitGuess();
    else if (key === 'BACKSPACE') removeLetter();
    else addLetter(key);
  }, [addLetter, removeLetter, submitGuess]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === 'Enter') { event.preventDefault(); handleKey('ENTER'); }
      else if (event.key === 'Backspace') { event.preventDefault(); handleKey('BACKSPACE'); }
      else if (/^[a-z]$/i.test(event.key)) handleKey(event.key);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKey]);

  const newGame = useCallback(() => {
    setSolutionWord(current => {
      const choices = WORDS.filter(word => word !== current);
      return choices[Math.floor(Math.random() * choices.length)];
    });
    setCurrentGuess('');
    setPastGuesses([]);
    setGameStatus('IN_PROGRESS');
    setMessage('');
  }, []);

  return { solutionWord, currentGuess, pastGuesses, gameStatus, message, handleKey, newGame };
}