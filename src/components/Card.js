import React from 'react';
import { FaQuestion } from 'react-icons/fa';

function Card({ card, isFlipped, isMatched, onFlip }) {
    return (
        <div className="relative w-20 h-20 cursor-pointer perspective-1000 group" onClick={() => onFlip(card.id)}>
                <div className={`relative w-full h-full transition-all duration-500 preserve-3d ${isFlipped || isMatched ? 'rotate-y-180' : 'hover:scale-110 hover:-translate-y-2'}`}>
                        <div className="absolute w-full h-full backface-hidden bg-gradient-to-br from-fuchsia-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg border-2 border-white/30 group-hover:shadow-fuchsia-400/50">
                                <FaQuestion className="text-3xl text-white/80 drop-shadow-md" />
                        </div>

                        <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-white rounded-xl flex items-center justify-center shadow-inner border-2 border-white" style={{ backgroundColor: isMatched ? '#f0fdf4' : 'white' }} >
                                <card.icon className={`text-4xl transition-transform duration-300 ${isMatched ? 'scale-125' : 'scale100'}`} style={{ color: card.color }} />
                        </div>
                </div>
        </div>
    );
}

export default Card;