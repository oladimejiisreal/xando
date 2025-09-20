"use client";

import React, { useState, useEffect } from "react";

export default function Page() {
  const [player1, setPlayer1] = useState("");
  const [player2, setPlayer2] = useState("");
  const [p1Shape, setP1Shape] = useState("X");
  const [started, setStarted] = useState(false);

  const emptyBoard = Array(9).fill("");
  const [board, setBoard] = useState(emptyBoard);
  const [turn, setTurn] = useState("X");
  const [winner, setWinner] = useState(null);
  const [winningCombo, setWinningCombo] = useState([]);
  const [scores, setScores] = useState({ p1: 0, p2: 0, ties: 0 });
  const [showConfetti, setShowConfetti] = useState(false);

  // New state for developer modal
  const [showDevModal, setShowDevModal] = useState(true);

  useEffect(() => {
    const result = checkWinner(board);
    if (result) {
      const { shape, combo } = result;
      setWinningCombo(combo);
      const winnerName =
        shape === p1Shape ? player1 || "Player 1" : player2 || "Player 2";
      setWinner({ name: winnerName, shape });
      setShowConfetti(true);
      setScores((s) => {
        if (shape === p1Shape) return { ...s, p1: s.p1 + 1 };
        return { ...s, p2: s.p2 + 1 };
      });
    } else if (!board.includes("") && !winner) {
      setScores((s) => ({ ...s, ties: s.ties + 1 }));
      setWinner({ name: "Tie", shape: null });
      setShowConfetti(true);
    }
  }, [board]);

  function startGame() {
    if (!player1 || !player2) {
      if (!player1) setPlayer1("Player 1");
      if (!player2) setPlayer2("Player 2");
    }
    setStarted(true);
    setBoard(emptyBoard);
    setTurn("X");
    setWinner(null);
    setWinningCombo([]);
    setShowConfetti(false);
  }

  function resetBoard() {
    setBoard(emptyBoard);
    setTurn("X");
    setWinner(null);
    setWinningCombo([]);
    setShowConfetti(false);
  }

  function resetScores() {
    setScores({ p1: 0, p2: 0, ties: 0 });
    resetBoard();
    setPlayer1("");
    setPlayer2("");
    setStarted(false);
  }

  function handleCellClick(i) {
    if (!started) return;
    if (board[i] !== "" || winner) return;
    const newBoard = [...board];
    newBoard[i] = turn;
    setBoard(newBoard);
    setTurn((t) => (t === "X" ? "O" : "X"));
  }

  function checkWinner(bd) {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (const combo of lines) {
      const [a, c, d] = combo;
      if (bd[a] && bd[a] === bd[c] && bd[a] === bd[d]) {
        return { shape: bd[a], combo };
      }
    }
    return null;
  }

  const p1Display = player1 || "Player 1";
  const p2Display = player2 || "Player 2";
  const p2Shape = p1Shape === "X" ? "O" : "X";

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
      {/* Developer Modal */}
      {showDevModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
          <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-black p-8 rounded-2xl shadow-2xl text-center max-w-lg w-full animate-fadeIn">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400">
              Meet the Developers
            </h2>
            <ul className="space-y-4 text-lg sm:text-xl text-gray-200 font-semibold">
              <li>
                <span className="text-pink-400 font-bold">1. Isreal</span>{" "}
                <span className="italic text-gray-400">known as devdara</span>
              </li>
              <li>
                <span className="text-purple-400 font-bold">2. Dara</span>{" "}
                <span className="italic text-gray-400">known as devab</span>
              </li>
              <li>
                <span className="text-blue-400 font-bold">3. Maleeq</span>{" "}
                <span className="italic text-gray-400">known as devola</span>
              </li>
              <li>
                <span className="text-green-400 font-bold">4. Qawiyyah</span>{" "}
                <span className="italic text-gray-400">known as devoyin</span>
              </li>
            </ul>
            <button
              onClick={() => setShowDevModal(false)}
              className="mt-8 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold rounded-lg shadow-lg hover:scale-105 transition-transform"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Main Game Container */}
      <div className="w-full max-w-4xl bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-4 text-center text-gray-900">
          Tic Tac Toe — Two Players
        </h1>

        {!started ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-900">
                Player 1 name
              </label>
              <input
                value={player1}
                onChange={(e) => setPlayer1(e.target.value)}
                className="w-full p-2 rounded-md border text-gray-900 font-medium"
                placeholder="Player 1"
              />

              <label className="text-sm font-semibold mt-3 text-gray-900">
                Choose shape
              </label>
              <div className="flex gap-3 mt-1">
                <button
                  onClick={() => setP1Shape("X")}
                  className={`px-4 py-2 rounded-md border font-bold ${
                    p1Shape === "X"
                      ? "bg-orange-500 text-white"
                      : "bg-white text-gray-800"
                  }`}
                >
                  X
                </button>
                <button
                  onClick={() => setP1Shape("O")}
                  className={`px-4 py-2 rounded-md border font-bold ${
                    p1Shape === "O"
                      ? "bg-blue-500 text-white"
                      : "bg-white text-gray-800"
                  }`}
                >
                  O
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-900">
                Player 2 name
              </label>
              <input
                value={player2}
                onChange={(e) => setPlayer2(e.target.value)}
                className="w-full p-2 rounded-md border text-gray-900 font-medium"
                placeholder="Player 2"
              />

              <div className="mt-6 text-sm text-gray-900 font-semibold">
                Player 2 will play as <strong>{p2Shape}</strong>
              </div>
            </div>

            <div className="sm:col-span-2 flex flex-col sm:flex-row gap-3 mt-2">
              <button
                onClick={startGame}
                className="flex-1 py-2 rounded-md bg-indigo-600 text-white font-semibold"
              >
                Start Game
              </button>
              <button
                onClick={resetScores}
                className="py-2 px-4 rounded-md border font-semibold"
              >
                Reset All
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col lg:flex-row items-center justify-between mb-4 gap-4">
              <div className="flex flex-wrap items-center gap-6">
                <div className="text-sm text-gray-900">
                  <div className="font-bold text-base sm:text-lg">
                    {p1Display}{" "}
                    <span className="text-xs text-gray-500">({p1Shape})</span>
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold text-orange-600">
                    {scores.p1}
                  </div>
                </div>

                <div className="text-sm text-gray-900">
                  <div className="font-bold text-base sm:text-lg">
                    {p2Display}{" "}
                    <span className="text-xs text-gray-500">({p2Shape})</span>
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold text-blue-600">
                    {scores.p2}
                  </div>
                </div>

                <div className="text-sm text-gray-900">
                  <div className="font-bold text-base sm:text-lg">Ties</div>
                  <div className="text-xl sm:text-2xl font-extrabold text-gray-700">
                    {scores.ties}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={resetBoard}
                  className="px-3 py-1 rounded-md border font-semibold"
                >
                  New Round
                </button>
                <button
                  onClick={resetScores}
                  className="px-3 py-1 rounded-md border font-semibold"
                >
                  Reset All
                </button>
                <button
                  onClick={() => setStarted(false)}
                  className="px-3 py-1 rounded-md border font-semibold"
                >
                  Edit Players
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto">
              {board.map((cell, i) => {
                const isWinning = winningCombo.includes(i);
                const colorClass =
                  cell === "X"
                    ? "text-orange-600"
                    : cell === "O"
                    ? "text-blue-600"
                    : "text-gray-900";
                return (
                  <button
                    key={i}
                    onClick={() => handleCellClick(i)}
                    className={`aspect-square flex items-center justify-center text-3xl sm:text-4xl md:text-5xl font-extrabold rounded-lg border bg-white/90 ${
                      cell ? "cursor-not-allowed" : "hover:bg-gray-50"
                    } ${isWinning ? "bg-yellow-200 animate-pulse" : ""} ${colorClass}`}
                  >
                    {cell}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 text-center text-base sm:text-lg font-semibold text-gray-900">
              {winner ? (
                winner.name === "Tie" ? (
                  <div>It's a tie!</div>
                ) : (
                  <div>
                    Winner:{" "}
                    <span
                      className={`${
                        winner.shape === "X"
                          ? "text-orange-600"
                          : "text-blue-600"
                      } font-bold`}
                    >
                      {winner.name}
                    </span>{" "}
                    ({winner.shape})
                  </div>
                )
              ) : (
                <div>
                  Turn:{" "}
                  <span
                    className={`${
                      turn === "X" ? "text-orange-600" : "text-blue-600"
                    } font-bold`}
                  >
                    {turn === p1Shape ? p1Display : p2Display}
                  </span>{" "}
                  ({turn})
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Confetti + Winner Modal */}
      {showConfetti && winner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
          <div className="relative z-50 pointer-events-auto w-full max-w-2xl mx-auto p-4 sm:p-6">
            <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 text-center">
              {winner.name === "Tie" ? (
                <h2 className="text-2xl sm:text-3xl font-extrabold mb-2 text-gray-900">
                  It's a tie!
                </h2>
              ) : (
                <>
                  <h2 className="text-2xl sm:text-3xl font-extrabold mb-2 text-gray-900">
                    {winner.name} wins!
                  </h2>
                  <p className="text-sm sm:text-base text-gray-600 mb-4">
                    ({winner.shape})
                  </p>
                </>
              )}
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => {
                    resetBoard();
                    setShowConfetti(false);
                  }}
                  className="px-4 py-2 rounded-md bg-indigo-600 text-white font-semibold"
                >
                  Play again
                </button>
                <button
                  onClick={() => {
                    setShowConfetti(false);
                  }}
                  className="px-4 py-2 rounded-md border font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>

          {/* Confetti Animation */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {Array.from({ length: 80 }).map((_, i) => {
              const left = Math.random() * 100;
              const delay = Math.random() * 1.5;
              const duration = 2 + Math.random() * 2;
              const size = 6 + Math.random() * 12;
              const rotate = Math.random() * 360;
              const bgColors = [
                "bg-red-500",
                "bg-green-400",
                "bg-blue-500",
                "bg-yellow-400",
                "bg-pink-500",
                "bg-purple-500",
                "bg-orange-400",
              ];
              const color = bgColors[Math.floor(Math.random() * bgColors.length)];
              return (
                <span
                  key={i}
                  className={`absolute ${color} rounded-sm`}
                  style={{
                    left: `${left}%`,
                    top: "-10%",
                    width: `${size}px`,
                    height: `${size * 0.6}px`,
                    transform: `rotate(${rotate}deg)`,
                    animation: `confetti-fall ${duration}s ${delay}s linear forwards`,
                  }}
                />
              );
            })}
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(-10vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) rotate(720deg);
            opacity: 0;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-in-out;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
