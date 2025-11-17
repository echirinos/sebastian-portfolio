'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

interface PhaserGameProps {
  onGameOver: (score: number) => void;
  onScoreUpdate: (score: number) => void;
}

interface Pipe {
  x: number;
  topHeight: number;
  bottomY: number;
  color: string;
  label: string;
  passed: boolean;
}

interface Cloud {
  x: number;
  y: number;
  width: number;
}

export default function PhaserGame({ onGameOver, onScoreUpdate }: PhaserGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLoopRef = useRef<number>();
  const [gameStarted, setGameStarted] = useState(false);

  const playerRef = useRef({
    x: 150,
    y: 200,
    velocity: 0,
    rotation: 0
  });

  const pipesRef = useRef<Pipe[]>([]);
  const cloudsRef = useRef<Cloud[]>([]);
  const scoreRef = useRef(0);
  const groundOffsetRef = useRef(0);
  const lastPipeSpawnRef = useRef(0);
  const gameOverRef = useRef(false);

  const violations = [
    { color: '#ef4444', label: 'ELECTRICAL' },
    { color: '#f59e0b', label: 'STRUCTURAL' },
    { color: '#8b5cf6', label: 'PLUMBING' },
    { color: '#06b6d4', label: 'SAFETY' }
  ];

  const flap = useCallback(() => {
    if (!gameStarted) {
      setGameStarted(true);
      return;
    }
    playerRef.current.velocity = -8;
  }, [gameStarted]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Initialize clouds
    cloudsRef.current = Array.from({ length: 5 }, () => ({
      x: Math.random() * 800,
      y: 50 + Math.random() * 150,
      width: 60 + Math.random() * 40
    }));

    const drawBird = () => {
      const { x, y, rotation } = playerRef.current;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((rotation * Math.PI) / 180);

      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.beginPath();
      ctx.ellipse(2, 5, 22, 19, 0, 0, Math.PI * 2);
      ctx.fill();

      // Body
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.ellipse(0, 0, 22, 19, 0, 0, Math.PI * 2);
      ctx.fill();

      // Body highlight
      ctx.fillStyle = 'rgba(252, 211, 77, 0.5)';
      ctx.beginPath();
      ctx.ellipse(-5, -3, 15, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Wing
      ctx.fillStyle = '#2563eb';
      ctx.beginPath();
      ctx.ellipse(-12, 4, 12, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      // Hard hat - brim
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.ellipse(0, -18, 21, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Hard hat - top
      ctx.fillStyle = '#fcd34d';
      ctx.beginPath();
      ctx.ellipse(0, -22, 15, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Eye white
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(8, -5, 7, 0, Math.PI * 2);
      ctx.fill();

      // Eye pupil
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(10, -4, 3, 0, Math.PI * 2);
      ctx.fill();

      // Beak
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(18, -2);
      ctx.lineTo(18, 2);
      ctx.lineTo(28, 0);
      ctx.closePath();
      ctx.fill();

      // Clipboard
      ctx.fillStyle = '#e5e7eb';
      ctx.fillRect(-14, 8, 8, 10);
      ctx.strokeStyle = '#1f2937';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-14, 8, 8, 10);

      // Legs
      ctx.fillStyle = '#f97316';
      ctx.fillRect(-8, 16, 3, 6);
      ctx.fillRect(0, 16, 3, 6);

      ctx.restore();
    };

    const drawPipe = (pipe: Pipe) => {
      const { x, topHeight, bottomY, color, label } = pipe;
      const pipeWidth = 70;

      ctx.strokeStyle = '#000';
      ctx.lineWidth = 3;

      // Top pipe
      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.fillRect(x + 2, 0, pipeWidth, topHeight);

      // Main body
      ctx.fillStyle = color;
      ctx.fillRect(x, 0, pipeWidth, topHeight);
      ctx.strokeRect(x, 0, pipeWidth, topHeight);

      // Stripes
      ctx.fillStyle = 'rgba(0,0,0,0.15)';
      for (let i = 0; i < topHeight; i += 40) {
        ctx.fillRect(x, i, pipeWidth, 15);
      }

      // Cap
      ctx.fillStyle = color;
      ctx.fillRect(x - 6, topHeight, pipeWidth + 12, 25);
      ctx.strokeRect(x - 6, topHeight, pipeWidth + 12, 25);

      // Label
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 10px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(label, x + pipeWidth / 2, topHeight + 16);

      // Bottom pipe
      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.fillRect(x + 2, bottomY, pipeWidth, 400 - bottomY);

      // Cap
      ctx.fillStyle = color;
      ctx.fillRect(x - 6, bottomY - 25, pipeWidth + 12, 25);
      ctx.strokeRect(x - 6, bottomY - 25, pipeWidth + 12, 25);

      // Main body
      ctx.fillStyle = color;
      ctx.fillRect(x, bottomY, pipeWidth, 400 - bottomY);
      ctx.strokeRect(x, bottomY, pipeWidth, 400 - bottomY);

      // Stripes
      ctx.fillStyle = 'rgba(0,0,0,0.15)';
      for (let i = bottomY; i < 400; i += 40) {
        ctx.fillRect(x, i, pipeWidth, 15);
      }

      // Warning emoji
      ctx.font = '18px Arial';
      ctx.fillText('⚠️', x + pipeWidth / 2, bottomY - 8);
    };

    const gameLoop = (timestamp: number) => {
      ctx.clearRect(0, 0, 800, 400);

      // Sky gradient
      const skyGradient = ctx.createLinearGradient(0, 0, 0, 350);
      skyGradient.addColorStop(0, '#87ceeb');
      skyGradient.addColorStop(1, '#e0f6ff');
      ctx.fillStyle = skyGradient;
      ctx.fillRect(0, 0, 800, 350);

      // Clouds
      cloudsRef.current.forEach(cloud => {
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.beginPath();
        ctx.ellipse(cloud.x, cloud.y, cloud.width, 30, 0, 0, Math.PI * 2);
        ctx.fill();

        if (gameStarted) {
          cloud.x -= 0.5;
          if (cloud.x < -100) {
            cloud.x = 850;
            cloud.y = 50 + Math.random() * 150;
          }
        }
      });

      // Ground
      ctx.fillStyle = '#2d5016';
      ctx.fillRect(0, 350, 800, 50);

      // Ground detail
      ctx.fillStyle = '#1a3d0a';
      ctx.fillRect(0, 350, 800, 2);

      // Grass effect
      if (gameStarted) {
        groundOffsetRef.current = (groundOffsetRef.current + 2) % 20;
      }
      ctx.fillStyle = '#3d7016';
      for (let i = -groundOffsetRef.current; i < 800; i += 20) {
        ctx.fillRect(i, 352, 10, 3);
      }

      if (gameStarted) {
        // Physics
        playerRef.current.velocity += 0.5; // gravity
        playerRef.current.y += playerRef.current.velocity;

        // Rotation
        if (playerRef.current.velocity < 0) {
          playerRef.current.rotation = -25;
        } else {
          playerRef.current.rotation = Math.min(playerRef.current.velocity * 3, 90);
        }

        // Spawn pipes
        if (timestamp - lastPipeSpawnRef.current > 1800) {
          const gapSize = 200; // Increased from 160 for easier gameplay
          const topHeight = 60 + Math.random() * 140; // Adjusted max height for better gaps
          const violation = violations[Math.floor(Math.random() * violations.length)];

          pipesRef.current.push({
            x: 800,
            topHeight,
            bottomY: topHeight + gapSize,
            color: violation.color,
            label: violation.label,
            passed: false
          });

          lastPipeSpawnRef.current = timestamp;
        }

        // Move and draw pipes
        pipesRef.current = pipesRef.current.filter(pipe => {
          pipe.x -= 3.5;

          // Check if passed for scoring
          if (!pipe.passed && pipe.x + 70 < playerRef.current.x) {
            pipe.passed = true;
            scoreRef.current += 1;
            onScoreUpdate(scoreRef.current);
          }

          // Collision detection - account for pipe caps
          if (!gameOverRef.current) {
            // Much smaller hitbox for very forgiving gameplay like Flappy Bird
            const birdLeft = playerRef.current.x - 12;
            const birdRight = playerRef.current.x + 12;
            const birdTop = playerRef.current.y - 10;
            const birdBottom = playerRef.current.y + 10;

            const pipeLeft = pipe.x;
            const pipeRight = pipe.x + 70;

            // Only check collision when bird is overlapping with pipe horizontally
            if (birdRight > pipeLeft && birdLeft < pipeRight) {
              // Account for 25px caps + generous padding for very forgiving collision
              const actualTopPipeBottom = pipe.topHeight + 25 + 15; // cap height + generous padding
              const actualBottomPipeTop = pipe.bottomY - 25 - 15; // cap height + generous padding

              if (birdTop < actualTopPipeBottom || birdBottom > actualBottomPipeTop) {
                gameOverRef.current = true;
                const finalScore = scoreRef.current;
                setTimeout(() => {
                  onGameOver(finalScore);
                  setGameStarted(false);
                }, 100);
                return true;
              }
            }
          }

          drawPipe(pipe);
          return pipe.x > -100;
        });

        // Check boundaries - more forgiving, only end if bird goes way off screen
        if (!gameOverRef.current && (playerRef.current.y < -20 || playerRef.current.y > 360)) {
          gameOverRef.current = true;
          const finalScore = scoreRef.current;
          setTimeout(() => {
            onGameOver(finalScore);
            setGameStarted(false);
          }, 100);
        }
      }

      // Draw bird
      drawBird();

      // Draw score
      if (gameStarted) {
        ctx.fillStyle = '#fff';
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 6;
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.strokeText(scoreRef.current.toString(), 400, 60);
        ctx.fillText(scoreRef.current.toString(), 400, 60);
      } else if (!gameStarted && scoreRef.current === 0) {
        ctx.fillStyle = '#fff';
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 5;
        ctx.font = 'bold 32px Arial';
        ctx.textAlign = 'center';
        ctx.strokeText('TAP TO FLY', 400, 180);
        ctx.fillText('TAP TO FLY', 400, 180);
      }

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameStarted, onGameOver, onScoreUpdate]);

  // Reset on game start
  useEffect(() => {
    if (gameStarted) {
      playerRef.current = { x: 150, y: 200, velocity: 0, rotation: 0 };
      pipesRef.current = [];
      scoreRef.current = 0;
      lastPipeSpawnRef.current = 0;
      gameOverRef.current = false;
      onScoreUpdate(0);
    }
  }, [gameStarted, onScoreUpdate]);

  return (
    <canvas
      ref={canvasRef}
      width={800}
      height={400}
      onClick={flap}
      onKeyDown={(e) => {
        if (e.key === ' ') {
          e.preventDefault();
          flap();
        }
      }}
      tabIndex={0}
      className="w-full cursor-pointer focus:outline-none"
      style={{ height: '400px', imageRendering: 'pixelated' }}
    />
  );
}
