'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Play, RotateCcw, Trophy } from 'lucide-react';
import dynamic from 'next/dynamic';

// Dynamically import Phaser to avoid SSR issues
const PhaserGame = dynamic(() => import('./PhaserGame').then(mod => ({ default: mod.default })), { ssr: false });

export default function InspectorRunner() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameOver'>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameKey, setGameKey] = useState(0);

  // Load high score from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('inspectorRunnerHighScore');
    if (saved) setHighScore(parseInt(saved));
  }, []);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setGameKey(prev => prev + 1);
  };

  const handleGameOver = (finalScore: number) => {
    console.log('Game Over! Final Score:', finalScore);
    setScore(finalScore);

    // Update high score
    if (finalScore > highScore) {
      setHighScore(finalScore);
      localStorage.setItem('inspectorRunnerHighScore', finalScore.toString());
    }

    // Set game over state after a brief delay to ensure score is updated
    setTimeout(() => {
      setGameState('gameOver');
    }, 100);
  };

  const resetGame = () => {
    setGameState('idle');
    setScore(0);
    setGameKey(prev => prev + 1);
  };

  const handleScoreUpdate = (newScore: number) => {
    setScore(newScore);
  };

  const obstacleTypes = [
    { type: 'railing', label: 'Broken Railings', color: '#ef4444' },
    { type: 'wiring', label: 'Exposed Wiring', color: '#f59e0b' },
    { type: 'crack', label: 'Foundation Cracks', color: '#8b5cf6' },
    { type: 'ladder', label: 'Unsafe Ladders', color: '#06b6d4' },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900/50" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center text-gray-900 dark:text-white mb-4">
            Inspector Flight
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-2">
            Help Sebastian fly through code violations! Tap or press SPACE to flap.
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>

          {/* Game Stats */}
          <div className="flex justify-between items-center mb-6 px-4">
            <div className="flex items-center gap-4">
              <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-md">
                <span className="text-sm text-gray-600 dark:text-gray-400">Score: </span>
                <span className="text-xl font-bold text-primary">{score}</span>
              </div>
              <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-md flex items-center gap-2">
                <Trophy className="w-4 h-4 text-yellow-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Best: </span>
                <span className="text-xl font-bold text-yellow-500">{highScore}</span>
              </div>
            </div>

            {gameState !== 'playing' && (
              <button
                onClick={gameState === 'idle' ? startGame : resetGame}
                className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                {gameState === 'idle' ? (
                  <>
                    <Play className="w-5 h-5" />
                    Start Game
                  </>
                ) : (
                  <>
                    <RotateCcw className="w-5 h-5" />
                    Play Again
                  </>
                )}
              </button>
            )}
          </div>

          {/* Game Canvas Container */}
          <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-gray-800 dark:border-gray-700">
            {gameState === 'playing' ? (
              <PhaserGame
                key={gameKey}
                onGameOver={handleGameOver}
                onScoreUpdate={handleScoreUpdate}
              />
            ) : (
              <div
                className="w-full bg-gradient-to-b from-sky-200 to-sky-100 dark:from-sky-900 dark:to-sky-800 cursor-pointer"
                style={{ height: '400px' }}
                onClick={gameState === 'idle' ? startGame : resetGame}
              >
                {/* Ground */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-b from-green-600 to-green-700 dark:from-green-800 dark:to-green-900"></div>
                <div className="absolute bottom-20 left-0 right-0 h-1 bg-gray-800 dark:bg-gray-600"></div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <div className="text-center text-white">
                    {gameState === 'idle' ? (
                      <>
                        <h3 className="text-2xl font-bold mb-4">Ready to Fly?</h3>
                        <p className="mb-6">Tap or press SPACE to start!</p>
                      </>
                    ) : (
                      <>
                        <h3 className="text-3xl font-bold mb-4">Inspection Failed!</h3>
                        <p className="text-gray-300 mb-6">You crashed into a violation!</p>
                        <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg mb-6 inline-block">
                          <p className="text-sm text-gray-300 mb-2">Final Score</p>
                          <p className="text-4xl font-bold text-primary">{score}</p>
                          {score === highScore && score > 0 && (
                            <p className="text-sm text-yellow-500 mt-2 font-semibold">New High Score!</p>
                          )}
                        </div>
                      </>
                    )}
                    <div className="flex justify-center gap-4 flex-wrap">
                      {obstacleTypes.map((type) => (
                        <div key={type.type} className="bg-white/10 px-3 py-1 rounded-lg text-sm">
                          <span style={{ color: type.color }}>■</span> {type.label}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Instructions */}
          <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            <p>Desktop: Press <kbd className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded">SPACE</kbd> to flap</p>
            <p>Mobile: Tap the game area to flap</p>
            <p className="mt-2 text-xs">Fly through the gaps between code violations!</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
