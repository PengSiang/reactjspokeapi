import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import "./Game.css";

const TOTAL_ROUNDS = 10;
const NUM_CHOICES = 4;
const MAX_POKEMON_ID = 151; // Gen 1 Pokemon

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
  if (excludeId !== undefined) {
    ids.add(excludeId);
  }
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

  // Fetch all Gen 1 Pokemon names on mount
  useEffect(() => {
    axios
      .get(`https://pokeapi.co/api/v2/pokemon?limit=${MAX_POKEMON_ID}`)
      .then((response) => {
        setAllPokemon(response.data.results);
      });
  }, []);

  const startRound = useCallback(() => {
    if (allPokemon.length === 0) return;

    setSelected(null);
    setRevealed(false);
    setLoading(true);

    // Pick a random Pokemon as the answer
    const correctIndex = Math.floor(Math.random() * allPokemon.length);
    const correctPokemon = allPokemon[correctIndex];

    // Pick wrong answer names
    const wrongIndices = getRandomIds(NUM_CHOICES - 1, correctIndex);
    const wrongNames = wrongIndices.map(
      (id) => allPokemon[id - 1]?.name || allPokemon[0].name
    );

    // Fetch the correct Pokemon's details for the sprite
    axios.get(correctPokemon.url).then((response) => {
      setCurrentPokemon(response.data);
      setChoices(
        shuffleArray([correctPokemon.name, ...wrongNames])
      );
      setLoading(false);
    });
  }, [allPokemon]);

  // Start first round when Pokemon list is loaded
  useEffect(() => {
    if (allPokemon.length > 0) {
      startRound();
    }
  }, [allPokemon, startRound]);

  const handleChoice = (name) => {
    if (selected !== null) return; // Already answered

    setSelected(name);
    setRevealed(true);

    const isCorrect = name === currentPokemon.name;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    // Move to next round after a delay
    setTimeout(() => {
      if (round >= TOTAL_ROUNDS) {
        setGameOver(true);
      } else {
        setRound((prev) => prev + 1);
        startRound();
      }
    }, 1500);
  };

  const handlePlayAgain = () => {
    setScore(0);
    setRound(1);
    setGameOver(false);
    startRound();
  };

  const getScoreMessage = () => {
    const pct = score / TOTAL_ROUNDS;
    if (pct === 1) return "Perfect! You're a true Pokemon Master!";
    if (pct >= 0.8) return "Amazing! Professor Oak would be proud!";
    if (pct >= 0.6) return "Great job, trainer!";
    if (pct >= 0.4) return "Not bad! Keep training!";
    return "Better luck next time, trainer!";
  };

  const getChoiceClass = (name) => {
    if (selected === null) return "choice-btn";
    if (name === currentPokemon.name) return "choice-btn correct";
    if (name === selected) return "choice-btn incorrect";
    return "choice-btn";
  };

  if (gameOver) {
    return (
      <li data-page-no="4" className="px-3">
        <div className="mx-auto position-relative">
          <div className="circle intro-circle-1"></div>
          <div className="circle intro-circle-2"></div>
          <div className="game-container game-over">
            <h2>Game Over!</h2>
            <div className="final-score">
              {score} / {TOTAL_ROUNDS}
            </div>
            <p className="score-message">{getScoreMessage()}</p>
            <button className="play-again-btn" onClick={handlePlayAgain}>
              Play Again
            </button>
          </div>
        </div>
      </li>
    );
  }

  return (
    <li data-page-no="4" className="px-3">
      <div className="mx-auto position-relative">
        <div className="circle intro-circle-1"></div>
        <div className="circle intro-circle-2"></div>
        <div className="game-container">
          <h2 className="game-title">Who's That Pokemon?</h2>

          <div className="game-header">
            <span>Round: {round}/{TOTAL_ROUNDS}</span>
            <span>Score: {score}</span>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="pokeball-spinner"></div>
              <p>Loading Pokemon...</p>
            </div>
          ) : (
            <>
              <div className="pokemon-display">
                <img
                  src={currentPokemon.sprites.other["official-artwork"].front_default || currentPokemon.sprites.front_default}
                  alt="Mystery Pokemon"
                  className={revealed ? "revealed" : "silhouette"}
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
                    {selected === currentPokemon.name
                      ? "Correct!"
                      : "Wrong!"}
                  </p>
                </div>
              )}

              <div className="choices-grid">
                {choices.map((name) => (
                  <button
                    key={name}
                    className={getChoiceClass(name)}
                    onClick={() => handleChoice(name)}
                    disabled={selected !== null}
                  >
                    {name}
                  </button>
                ))}
              </div>

              <div className="progress-bar-container">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${(round / TOTAL_ROUNDS) * 100}%` }}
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
