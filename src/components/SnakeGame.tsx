import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 120;

type Point = { x: number; y: number };

const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [highScore, setHighScore] = useState(0);

  const directionRef = useRef(direction);
  directionRef.current = direction;

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
        e.preventDefault();
      }

      const { x, y } = directionRef.current;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (x !== -1) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          if (gameOver) resetGame();
          else setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, generateFood]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        // Check wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          handleGameOver();
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          handleGameOver();
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const handleGameOver = () => {
      setGameOver(true);
      setHighScore(prev => Math.max(prev, score));
    };

    const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 5);
    const intervalId = setInterval(moveSnake, speed);
    
    return () => clearInterval(intervalId);
  }, [gameOver, isPaused, food, score, generateFood]);

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Score Board */}
      <div className="flex gap-12 bg-gray-900/80 backdrop-blur-md border border-neon-cyan/30 px-10 py-4 rounded-xl shadow-[0_0_20px_rgba(0,243,255,0.15)]">
        <div className="text-center">
          <p className="text-gray-400 text-sm font-digital uppercase tracking-[0.2em] mb-1">Score</p>
          <p 
            className="text-6xl font-digital font-bold text-neon-cyan drop-shadow-[0_0_8px_rgba(0,243,255,0.8)] glitch-text-sub"
            data-text={score.toString().padStart(4, '0')}
          >
            {score.toString().padStart(4, '0')}
          </p>
        </div>
        <div className="w-px bg-gray-700"></div>
        <div className="text-center">
          <p className="text-gray-400 text-sm font-digital uppercase tracking-[0.2em] mb-1">High Score</p>
          <p 
            className="text-6xl font-digital font-bold text-neon-pink drop-shadow-[0_0_8px_rgba(255,0,255,0.8)] glitch-text-pink"
            data-text={highScore.toString().padStart(4, '0')}
          >
            {highScore.toString().padStart(4, '0')}
          </p>
        </div>
      </div>

      {/* Game Grid */}
      <div className="relative p-2 bg-gray-900/50 rounded-xl border-2 border-neon-cyan/50 shadow-[0_0_30px_rgba(0,243,255,0.2)]">
        <div 
          className="grid bg-black/80 rounded-lg overflow-hidden"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: '400px',
            height: '400px'
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = !isSnakeHead && snake.some(segment => segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`w-full h-full border-[0.5px] border-gray-800/30 ${
                  isSnakeHead ? 'bg-neon-green shadow-[0_0_10px_rgba(57,255,20,1)] z-10 rounded-sm' :
                  isSnakeBody ? 'bg-neon-green/80 shadow-[0_0_5px_rgba(57,255,20,0.5)] rounded-sm scale-90' :
                  isFood ? 'bg-neon-pink shadow-[0_0_15px_rgba(255,0,255,1)] rounded-full scale-75 animate-pulse' :
                  ''
                }`}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center rounded-xl z-20">
            <h2 
              className="text-7xl font-digital font-black text-neon-pink mb-2 drop-shadow-[0_0_15px_rgba(255,0,255,0.8)] tracking-widest glitch-text-pink"
              data-text="GAME OVER"
            >
              GAME OVER
            </h2>
            <p className="text-gray-300 mb-6 font-digital text-2xl tracking-widest">Final Score: {score}</p>
            <button 
              onClick={resetGame}
              className="px-8 py-3 bg-transparent border-2 border-neon-cyan text-neon-cyan font-digital text-xl tracking-widest uppercase hover:bg-neon-cyan hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(0,243,255,0.4)] hover:shadow-[0_0_25px_rgba(0,243,255,0.8)] rounded-md"
            >
              Play Again
            </button>
          </div>
        )}

        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center rounded-xl z-20">
            <h2 
              className="text-7xl font-digital font-black text-neon-cyan mb-2 drop-shadow-[0_0_15px_rgba(0,243,255,0.8)] tracking-widest glitch-text-sub"
              data-text="PAUSED"
            >
              PAUSED
            </h2>
            <p className="text-gray-400 font-digital text-xl tracking-widest">Press SPACE to resume</p>
          </div>
        )}
      </div>

      <div className="text-gray-500 font-mono text-sm flex gap-4">
        <span>[W A S D] or [ARROWS] to move</span>
        <span>[SPACE] to pause</span>
      </div>
    </div>
  );
}
