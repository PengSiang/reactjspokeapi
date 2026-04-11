import React, { useState, useEffect, useCallback, useRef } from "react";
import "./Snake.css";

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 5;
const MIN_SPEED = 60;

const DIRECTIONS = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
};

function getRandomPosition(snake) {
  let pos;
  do {
    pos = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (snake.some((seg) => seg.x === pos.x && seg.y === pos.y));
  return pos;
}

const Snake = () => {
  const [gameState, setGameState] = useState("menu"); // menu | playing | paused | over
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 15, y: 10 });
  const [direction, setDirection] = useState(DIRECTIONS.ArrowRight);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem("snakeHighScore");
    return saved ? parseInt(saved, 10) : 0;
  });
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const directionRef = useRef(direction);
  const gameLoopRef = useRef(null);
  const canChangeDirection = useRef(true);

  directionRef.current = direction;

  const resetGame = useCallback(() => {
    const initialSnake = [{ x: 10, y: 10 }];
    setSnake(initialSnake);
    setFood(getRandomPosition(initialSnake));
    setDirection(DIRECTIONS.ArrowRight);
    directionRef.current = DIRECTIONS.ArrowRight;
    setScore(0);
    setSpeed(INITIAL_SPEED);
  }, []);

  const startGame = useCallback(() => {
    resetGame();
    setGameState("playing");
  }, [resetGame]);

  const gameOver = useCallback(() => {
    setGameState("over");
    if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
      gameLoopRef.current = null;
    }
    setHighScore((prev) => {
      const newHigh = Math.max(prev, score);
      localStorage.setItem("snakeHighScore", newHigh.toString());
      return newHigh;
    });
  }, [score]);

  const moveSnake = useCallback(() => {
    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const dir = directionRef.current;
      const newHead = {
        x: head.x + dir.x,
        y: head.y + dir.y,
      };

      // Wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setTimeout(gameOver, 0);
        return prevSnake;
      }

      // Self collision
      if (prevSnake.some((seg) => seg.x === newHead.x && seg.y === newHead.y)) {
        setTimeout(gameOver, 0);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      setFood((prevFood) => {
        if (newHead.x === prevFood.x && newHead.y === prevFood.y) {
          setScore((s) => s + 10);
          setSpeed((spd) => Math.max(MIN_SPEED, spd - SPEED_INCREMENT));
          return getRandomPosition(newSnake);
        }
        newSnake.pop();
        return prevFood;
      });

      canChangeDirection.current = true;
      return newSnake;
    });
  }, [gameOver]);

  // Game loop
  useEffect(() => {
    if (gameState !== "playing") return;

    gameLoopRef.current = setInterval(moveSnake, speed);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [gameState, speed, moveSnake]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        if (gameState === "playing") setGameState("paused");
        else if (gameState === "paused") setGameState("playing");
        else if (gameState === "over") startGame();
        return;
      }

      if (gameState !== "playing") return;

      const newDir = DIRECTIONS[e.key];
      if (!newDir || !canChangeDirection.current) return;

      // Prevent reversing
      const current = directionRef.current;
      if (newDir.x + current.x === 0 && newDir.y + current.y === 0) return;

      e.preventDefault();
      canChangeDirection.current = false;
      setDirection(newDir);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gameState, startGame]);

  // Touch controls
  const touchStartRef = useRef(null);

  const handleTouchStart = (e) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || gameState !== "playing") return;

    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;

    if (Math.abs(dx) < 20 && Math.abs(dy) < 20) return; // Too small

    const current = directionRef.current;
    let newDir;

    if (Math.abs(dx) > Math.abs(dy)) {
      newDir = dx > 0 ? DIRECTIONS.ArrowRight : DIRECTIONS.ArrowLeft;
    } else {
      newDir = dy > 0 ? DIRECTIONS.ArrowDown : DIRECTIONS.ArrowUp;
    }

    if (newDir.x + current.x === 0 && newDir.y + current.y === 0) return;
    setDirection(newDir);
    touchStartRef.current = null;
  };

  const handleMobileDirection = (dir) => {
    if (gameState !== "playing") return;
    const newDir = DIRECTIONS[dir];
    const current = directionRef.current;
    if (newDir.x + current.x === 0 && newDir.y + current.y === 0) return;
    setDirection(newDir);
  };

  // --- MENU ---
  if (gameState === "menu") {
    return (
      <li data-page-no="5" className="px-3">
        <div className="mx-auto position-relative">
          <div className="circle intro-circle-1"></div>
          <div className="circle intro-circle-2"></div>
          <div className="snake-container snake-menu">
            <h2 className="snake-title">Snake Game</h2>
            <div className="snake-preview">
              <div className="preview-snake"></div>
              <div className="preview-snake"></div>
              <div className="preview-snake"></div>
              <div className="preview-snake"></div>
              <div className="preview-food"></div>
            </div>
            <div className="snake-rules">
              <div className="snake-rule">Arrow keys or swipe to move</div>
              <div className="snake-rule">Eat food to grow & score</div>
              <div className="snake-rule">Don't hit walls or yourself</div>
              <div className="snake-rule">Space to pause</div>
            </div>
            {highScore > 0 && (
              <p className="snake-high-score">High Score: {highScore}</p>
            )}
            <button className="snake-start-btn" onClick={startGame}>
              Start Game
            </button>
          </div>
        </div>
      </li>
    );
  }

  // --- GAME OVER ---
  if (gameState === "over") {
    return (
      <li data-page-no="5" className="px-3">
        <div className="mx-auto position-relative">
          <div className="circle intro-circle-1"></div>
          <div className="circle intro-circle-2"></div>
          <div className="snake-container snake-menu">
            <h2 className="snake-title">Game Over!</h2>
            <div className="snake-final-score">{score}</div>
            <p className="snake-score-label">points</p>
            {score >= highScore && score > 0 && (
              <p className="snake-new-high">New High Score!</p>
            )}
            {highScore > 0 && (
              <p className="snake-high-score">High Score: {highScore}</p>
            )}
            <button className="snake-start-btn" onClick={startGame}>
              Play Again
            </button>
          </div>
        </div>
      </li>
    );
  }

  // --- PLAYING / PAUSED ---
  return (
    <li data-page-no="5" className="px-3">
      <div className="mx-auto position-relative">
        <div className="circle intro-circle-1"></div>
        <div className="circle intro-circle-2"></div>
        <div className="snake-container">
          <div className="snake-header">
            <span>Score: {score}</span>
            <span>Best: {highScore}</span>
          </div>

          <div
            className="snake-board"
            style={{
              width: GRID_SIZE * CELL_SIZE,
              height: GRID_SIZE * CELL_SIZE,
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {snake.map((seg, i) => (
              <div
                key={i}
                className={`snake-segment ${i === 0 ? "snake-head" : ""}`}
                style={{
                  left: seg.x * CELL_SIZE,
                  top: seg.y * CELL_SIZE,
                  width: CELL_SIZE - 1,
                  height: CELL_SIZE - 1,
                }}
              />
            ))}
            <div
              className="snake-food"
              style={{
                left: food.x * CELL_SIZE,
                top: food.y * CELL_SIZE,
                width: CELL_SIZE - 1,
                height: CELL_SIZE - 1,
              }}
            />

            {gameState === "paused" && (
              <div className="snake-paused-overlay">
                <p>PAUSED</p>
                <span>Press Space to resume</span>
              </div>
            )}
          </div>

          {/* Mobile controls */}
          <div className="mobile-controls">
            <div className="controls-row">
              <button
                className="control-btn"
                onTouchStart={() => handleMobileDirection("ArrowUp")}
                onClick={() => handleMobileDirection("ArrowUp")}
              >
                &#9650;
              </button>
            </div>
            <div className="controls-row">
              <button
                className="control-btn"
                onTouchStart={() => handleMobileDirection("ArrowLeft")}
                onClick={() => handleMobileDirection("ArrowLeft")}
              >
                &#9664;
              </button>
              <button
                className="control-btn"
                onTouchStart={() => handleMobileDirection("ArrowDown")}
                onClick={() => handleMobileDirection("ArrowDown")}
              >
                &#9660;
              </button>
              <button
                className="control-btn"
                onTouchStart={() => handleMobileDirection("ArrowRight")}
                onClick={() => handleMobileDirection("ArrowRight")}
              >
                &#9654;
              </button>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};

export default Snake;
