import React, { useEffect, useState, useCallback, useRef } from "react";
import axios from "axios";
import "./Game.css";

const NUM_CHOICES = 4;
const MAX_POKEMON_ID = 151;
const TIME_PER_QUESTION = 10; // seconds
const MAX_POINTS = 1000;

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function getRandomIds(count, excludeId) {
  const ids = new Set();
  if (excludeId !== undefined) ids.add(excludeId);
  while (ids.size < count + (excludeId !== undefined ? 1 : 0)) {
    ids.add(Math.floor(Math.random() * MAX_POKEMON_ID) + 1);
  }
  ids.delete(excludeId);
  return [...ids].slice(0, count);
}

const Game = () => {
  const [allPokemon, setAllPokemon] = useState([]);
  const [currentPokemon, setCurrentPokemon] = useState(null);
  const [choices, setChoices] = useState([]);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);
  const [gameOver, setGameOver] = useState(false);
  const [loading, setLoading] = useState(true);
  const [gameStarted, setGameStarted] = useState(false);
  const [totalRounds, setTotalRounds] = useState(10);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const [roundPoints, setRoundPoints] = useState(null);
  const [maxPossibleScore, setMaxPossibleScore] = useState(0);

  const timerRef = useRef(null);
  const roundStartTimeRef = useRef(null);

  useEffect(() => {
    axios
      .get(`https://pokeapi.co/api/v2/pokemon?limit=${MAX_POKEMON_ID}`)
      .then((response) => {
        setAllPokemon(response.data.results);
      });
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startRound = useCallback(() => {
    if (allPokemon.length === 0) return;

    setSelected(null);
    setRevealed(false);
    setLoading(true);
    setRoundPoints(null);
    setTimeLeft(TIME_PER_QUESTION);
    stopTimer();

    const correctIndex = Math.floor(Math.random() * allPokemon.length);
    const correctPokemon = allPokemon[correctIndex];

    const wrongIndices = getRandomIds(NUM_CHOICES - 1, correctIndex);
    const wrongNames = wrongIndices.map(
      (id) => allPokemon[id - 1]?.name || allPokemon[0].name
    );

    axios.get(correctPokemon.url).then((response) => {
      setCurrentPokemon(response.data);
      setChoices(shuffleArray([correctPokemon.name, ...wrongNames]));
      setLoading(false);
      roundStartTimeRef.current = Date.now();

      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 0.1) {
            return 0;
          }
          return Math.max(0, prev - 0.1);
        });
      }, 100);
    });
  }, [allPokemon, stopTimer]);

  // Handle time running out
  useEffect(() => {
    if (timeLeft <= 0 && !revealed && !loading && gameStarted) {
      stopTimer();
      setSelected(null);
      setRevealed(true);
      setRoundPoints(0);

      setTimeout(() => {
        if (round >= totalRounds) {
          setGameOver(true);
        } else {
          setRound((prev) => prev + 1);
          startRound();
        }
      }, 2000);
    }
  }, [timeLeft, revealed, loading, gameStarted, round, totalRounds, stopTimer, startRound]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => stopTimer();
  }, [stopTimer]);

  const handleStartGame = (rounds) => {
    setTotalRounds(rounds);
    setMaxPossibleScore(rounds * MAX_POINTS);
    setGameStarted(true);
    setScore(0);
    setRound(1);
    setGameOver(false);
  };

  useEffect(() => {
    if (gameStarted && allPokemon.length > 0) {
      startRound();
    }
  }, [gameStarted, allPokemon, startRound]);

  const handleChoice = (name) => {
    if (selected !== null || revealed) return;

    stopTimer();
    setSelected(name);
    setRevealed(true);

    const isCorrect = name === currentPokemon.name;
    let points = 0;

    if (isCorrect) {
      const elapsed = (Date.now() - roundStartTimeRef.current) / 1000;
      const timeRatio = Math.max(0, (TIME_PER_QUESTION - elapsed) / TIME_PER_QUESTION);
      points = Math.round(MAX_POINTS * timeRatio);
      points = Math.max(100, points); // Minimum 100 for correct
      setScore((prev) => prev + points);
    }
    setRoundPoints(points);

    setTimeout(() => {
      if (round >= totalRounds) {
        setGameOver(true);
      } else {
        setRound((prev) => prev + 1);
        startRound();
      }
    }, 2000);
  };

  const handlePlayAgain = () => {
    setGameStarted(false);
    setScore(0);
    setRound(1);
    setGameOver(false);
    setRoundPoints(null);
    stopTimer();
  };

  const getScoreMessage = () => {
    const pct = score / maxPossibleScore;
    if (pct >= 0.9) return "Perfect! You're a true Pokemon Master!";
    if (pct >= 0.7) return "Amazing! Professor Oak would be proud!";
    if (pct >= 0.5) return "Great job, trainer!";
    if (pct >= 0.3) return "Not bad! Keep training!";
    return "Better luck next time, trainer!";
  };

  const getChoiceClass = (name) => {
    if (selected === null && !revealed) return "choice-btn";
    if (currentPokemon && name === currentPokemon.name) return "choice-btn correct";
    if (name === selected) return "choice-btn incorrect";
    return "choice-btn";
  };

  // Brightness: starts at 0 (silhouette), increases to ~0.6 as time runs out
  const getRevealBrightness = () => {
    if (revealed) return 1;
    const elapsed = TIME_PER_QUESTION - timeLeft;
    return Math.min(0.6, (elapsed / TIME_PER_QUESTION) * 0.6);
  };

  const getTimerColor = () => {
    if (timeLeft > 6) return "#28a745";
    if (timeLeft > 3) return "#ff9800";
    return "#dc3545";
  };

  // --- START PAGE ---
  if (!gameStarted) {
    return (
      <li data-page-no="4" className="px-3">
        <div className="mx-auto position-relative">
          <div className="circle intro-circle-1"></div>
          <div className="circle intro-circle-2"></div>
          <div className="game-container start-screen">
            <h2 className="game-title">Who's That Pokemon?</h2>
            <p className="start-subtitle">
              Identify Pokemon from their silhouette before time runs out!
              The image reveals more as the timer counts down — guess fast for bonus points!
            </p>
            <div className="start-rules">
              <div className="rule-item">
                <span className="rule-icon">&#9200;</span>
                <span>{TIME_PER_QUESTION}s per question</span>
              </div>
              <div className="rule-item">
                <span className="rule-icon">&#11088;</span>
                <span>Up to {MAX_POINTS} pts per question</span>
              </div>
              <div className="rule-item">
                <span className="rule-icon">&#9889;</span>
                <span>Faster = more points</span>
              </div>
            </div>
            <p className="choose-label">Choose number of questions:</p>
            <div className="round-options">
              {[5, 10, 20].map((count) => (
                <button
                  key={count}
                  className="round-option-btn"
                  onClick={() => handleStartGame(count)}
                  disabled={allPokemon.length === 0}
                >
                  <span className="round-count">{count}</span>
                  <span className="round-label">Questions</span>
                </button>
              ))}
            </div>
            {allPokemon.length === 0 && (
              <div className="loading-container" style={{ minHeight: "80px" }}>
                <div className="pokeball-spinner"></div>
                <p>Loading Pokemon data...</p>
              </div>
            )}
          </div>
        </div>
      </li>
    );
  }

  // --- GAME OVER ---
  if (gameOver) {
    return (
      <li data-page-no="4" className="px-3">
        <div className="mx-auto position-relative">
          <div className="circle intro-circle-1"></div>
          <div className="circle intro-circle-2"></div>
          <div className="game-container game-over">
            <h2>Game Over!</h2>
            <div className="final-score">
              {score.toLocaleString()} pts
            </div>
            <p className="score-subtitle">
              out of {maxPossibleScore.toLocaleString()} possible
            </p>
            <p className="score-message">{getScoreMessage()}</p>
            <button className="play-again-btn" onClick={handlePlayAgain}>
              Play Again
            </button>
          </div>
        </div>
      </li>
    );
  }

  // --- GAMEPLAY ---
  return (
    <li data-page-no="4" className="px-3">
      <div className="mx-auto position-relative">
        <div className="circle intro-circle-1"></div>
        <div className="circle intro-circle-2"></div>
        <div className="game-container">
          <h2 className="game-title">Who's That Pokemon?</h2>

          <div className="game-header">
            <span>Round: {round}/{totalRounds}</span>
            <span className="score-display">{score.toLocaleString()} pts</span>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="pokeball-spinner"></div>
              <p>Loading Pokemon...</p>
            </div>
          ) : (
            <>
              {/* Timer */}
              <div className="timer-container">
                <div
                  className="timer-bar"
                  style={{
                    width: `${(timeLeft / TIME_PER_QUESTION) * 100}%`,
                    background: getTimerColor(),
                  }}
                ></div>
              </div>
              <div className="timer-text" style={{ color: getTimerColor() }}>
                {timeLeft.toFixed(1)}s
              </div>

              <div className="pokemon-display">
                <img
                  src={
                    currentPokemon.sprites.other["official-artwork"]
                      .front_default || currentPokemon.sprites.front_default
                  }
                  alt="Mystery Pokemon"
                  style={{ filter: `brightness(${getRevealBrightness()})` }}
                />
                {!revealed && <span className="question-mark">?</span>}
              </div>

              {revealed && (
                <div>
                  <p className="pokemon-name-reveal">{currentPokemon.name}</p>
                  <p
                    className={`result-text ${
                      selected === currentPokemon.name
                        ? "correct-text"
                        : "incorrect-text"
                    }`}
                  >
                    {selected === null
                      ? "Time's up!"
                      : selected === currentPokemon.name
                      ? `Correct! +${roundPoints} pts`
                      : "Wrong! +0 pts"}
                  </p>
                </div>
              )}

              <div className="choices-grid">
                {choices.map((name) => (
                  <button
                    key={name}
                    className={getChoiceClass(name)}
                    onClick={() => handleChoice(name)}
                    disabled={selected !== null || revealed}
                  >
                    {name}
                  </button>
                ))}
              </div>

              <div className="progress-bar-container">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${(round / totalRounds) * 100}%` }}
                ></div>
              </div>
            </>
          )}
        </div>
      </div>
    </li>
  );
};

export default Game;
