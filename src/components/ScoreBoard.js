import React from 'react';
import { FaClock, FaMousePointer, FaCheck, FaSyncAlt } from 'react-icons/fa';

function ScoreBoard({ moves, seconds, matchedCount, totalPairs, onReset, setDifficulty, difficulty }) {
    const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

    return (
        <div className="flex flex-col items-center gab-6 mb-8 w-full max-w-md">
                <div className="flex gap-2 bg-black/20 p-2 rounded-full backdrop-blur-sm">
                        {[4,6,8].map((level) => (
                                <button
                                        key={level}
                                        onClick={() => { setDifficulty(level) }}
                                        className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${
                                                difficulty === level
                                                ? 'bg-yellow-400 text-indigo-900 shadow-lg'
                                                : 'text-white hover:bg-white/10'
                                        }`}
                                >
                                        {level === 4 ? 'Easy (4)' : level === 6 ? 'Medium (6)' : 'Hard(8)'}
                                </button>                                
                        ))}
                </div>
                
                <div className="grid grid-cols-3 gap-4 w-full">
                        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex flex-col items-center shadow-xl">
                                <div className="flex items-center gap-2 text-indigo-200 text-xs font-bold uppercase tracking-wider mb-1">
                                        <FaClock /> Waktu
                                </div>
                                <span className="text-2xl font-mono text-white">{formatTime(seconds)}</span>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex flex-col items-center shadow-xl">
                                <div className="flex items-center gap-2 text-indigo-200 text-xs font-bold uppercase tracking-wider mb-1">
                                        <FaMousePointer /> Percobaan
                                </div>
                                <span className="text-2xl font-mono text-white">{moves}</span>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex flex-col items-center shadow-xl">
                                <div className="flex items-center gap-2 text-indigo-200 text-xs font-bold uppercase tracking-wider mb-1">
                                        <FaCheck /> Ditemukan
                                </div>
                                <span className="text-2xl font-mono text-white">{matchedCount}/{totalPairs}</span>
                        </div>
                </div>

                <button
                        onClick={onReset}
                        className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-indigo-900 px-8 py-3 rounded-xl font-bold transition-all active:scale-95 shadow-lg"
                >
                        <FaSyncAlt /> Acak Ulang
                </button>
            </div>
    );
}

export default ScoreBoard;