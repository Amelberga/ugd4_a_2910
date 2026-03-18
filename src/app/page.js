'use client';

import React, { useState, useEffect } from 'react';

import GameBoard from '../components/GameBoard';
import ScoreBoard from '../components/ScoreBoard';

import { GiCardJoker } from 'react-icons/gi';
import { FaAppleAlt, FaLemon, FaHeart, FaStar, FaBomb, FaGhost, FaRocket, FaCloud } from 'react-icons/fa';

const ICONS = [
  { icon: FaAppleAlt, color: '#ef4444' },
  { icon: FaLemon, color: '#eab308' },
  { icon: FaHeart, color: '#ec4899' },
  { icon: FaStar, color: '#f97316' },
  { icon: FaBomb, color: '#4b5563' },
  { icon: FaGhost, color: '#94a3b8' },
  { icon: FaRocket, color: '#3b82f6' },
  { icon: FaCloud, color: '#06b6d4' },
];

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; 
  }
  return shuffled;
};

export default function Home() {
  const [difficulty, setDifficulty] = useState(4);
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  const createCards = (numPairs) => {
    const selectedIcons = ICONS.slice(0, numPairs);
    const paired = selectedIcons.flatMap((item, index) => [
      { id: index * 2, icon: item.icon, color: item.color, pairId: index },
      { id: index * 2 + 1, icon: item.icon, color: item.color, pairId: index },
    ]);
    return shuffleArray(paired);
  };


  useEffect(() => {
      setCards(createCards(difficulty));
      setFlippedCards([]);
      setMatchedCards([]);
      setMoves(0);
      setSeconds(0);
      setIsActive(false);
    }, [difficulty]);

  useEffect(() => {
    let interval = null;
    if (isActive && matchedCards.length < difficulty) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, matchedCards, difficulty]);

  useEffect(() => {
    if (flippedCards.length === 2) {
      setMoves(prev => prev + 1);
      const [firstId, secondId] = flippedCards;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      if (firstCard.pairId === secondCard.pairId) {
        setMatchedCards(prev => [...prev, firstCard.pairId]);
        setFlippedCards([]);
      } else {
        setTimeout(() => setFlippedCards([]), 1000);
      }
    }
  }, [flippedCards, cards]);

  const handleCardFlip = (id) => {
    if (!isActive) setIsActive(true);
    if (flippedCards.length < 2 && !flippedCards.includes(id) && !matchedCards.includes(cards.find(c => c.id === id).pairId)) {
      setFlippedCards(prev => [...prev, id]);
    }
  };

  const resetGame = () => {
    setCards(createCards(difficulty));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setSeconds(0);
    setIsActive(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-lime-950 via-white-900 to-mint-900 p-4 transition-all duration-500">
      <h1 className="text-5xl font-extrabold mb-8 text-white drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)] flex items-center gap-4">
        <GiCardJoker className="text-yellow-400 animate-bounce" /> Memory Card
      </h1>

      <ScoreBoard
        moves={moves}
        seconds={seconds}
        matchedCount={matchedCards.length}
        totalPairs={difficulty}
        onReset={() => setCards(createCards(difficulty))}
        setDifficulty={setDifficulty}
        difficulty={difficulty}
      />

      <GameBoard
        cards={cards}
        flippedCards={flippedCards}
        matchedCards={matchedCards}
        onFlip={handleCardFlip}
        difficulty={difficulty}
      />

      {matchedCards.length === difficulty && (
        <div className="mt-8 p-4 bg-yellow-400/20 border border-yellow-400 rounded-xl text-yellow-200 animate-pulse">
          🎉Selamat! Selesai dalam {Math.floor(seconds / 60)}:{(seconds % 60).toString().padStart(2, '0')} dengan {moves} percobaan!
        </div>
      )}
    </div>
  );
}