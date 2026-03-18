import React from 'react';
import Card from './Card';

function GameBoard({ cards, flippedCards, matchedCards, onFlip, difficulty }) {
        const gridCols = difficulty === 8 ? 'grid-cols-4' : 'grid-cols-4';

        return (
                <div className={`grid ${gridCols} gap-4 p-6 bg-white/5 rounded-3xl backdrop-blue-sm border border-white/10`}>
                        {cards.map(card => (
                                <Card
                                        key={card.id}
                                        card={card}
                                        isFlipped={flippedCards.includes(card.id)}
                                        isMatched={matchedCards.includes(card.pairId)}
                                        onFlip={onFlip}
                                />
                        ))}
                </div>
        );
}

export default GameBoard;