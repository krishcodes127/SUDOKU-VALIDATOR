import React, { useState } from "react";
import "./App.css";

export default function App() {
  // Create empty 9×9 board
  const emptyBoard = Array(9)
    .fill(null)
    .map(() => Array(9).fill(""));

  const [board, setBoard] = useState(emptyBoard);
  const [conflicts, setConflicts] = useState(new Set());
  const [result, setResult] = useState("");

  // Update cell value
  const handleChange = (r, c, value) => {
    if (value === "" || /^[1-9]$/.test(value)) {
      const copy = board.map((row) => [...row]);
      copy[r][c] = value;
      setBoard(copy);
    }
  };

  // Validate the Sudoku board
  const validateSudoku = () => {
    let conflictSet = new Set();
    let isValid = true;

    // --------- Check Rows ----------
    for (let r = 0; r < 9; r++) {
      let seen = {};
      for (let c = 0; c < 9; c++) {
        let val = board[r][c];
        if (val !== "") {
          if (seen[val]) {
            isValid = false;
            conflictSet.add(`${r}-${c}`);
            conflictSet.add(`${r}-${seen[val]}`);
          } else {
            seen[val] = c;
          }
        }
      }
    }

    // --------- Check Columns ----------
    for (let c = 0; c < 9; c++) {
      let seen = {};
      for (let r = 0; r < 9; r++) {
        let val = board[r][c];
        if (val !== "") {
          if (seen[val]) {
            isValid = false;
            conflictSet.add(`${r}-${c}`);
            conflictSet.add(`${seen[val]}-${c}`);
          } else {
            seen[val] = r;
          }
        }
      }
    }

    // --------- Check 3×3 Subgrids ----------
    for (let startR = 0; startR < 9; startR += 3) {
      for (let startC = 0; startC < 9; startC += 3) {
        let seen = {};
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            let row = startR + r;
            let col = startC + c;
            let val = board[row][col];
            if (val !== "") {
              let boxId = r * 3 + c; // position in subgrid
              if (seen[val] !== undefined) {
                isValid = false;
                conflictSet.add(`${row}-${col}`);
                conflictSet.add(seen[val]); // stored as row-col
              } else {
                seen[val] = `${row}-${col}`;
              }
            }
          }
        }
      }
    }

    setConflicts(conflictSet);

    if (isValid) {
      setResult("✔️ Sudoku is valid so far!");
    } else {
      setResult("❌ Invalid Sudoku! Conflicts found.");
    }
  };

  // Reset board
  const clearBoard = () => {
    setBoard(emptyBoard);
    setConflicts(new Set());
    setResult("");
  };

  return (
    <div className="app">
      <h1>Sudoku Validator</h1>
      <p>Enter numbers 1–9 and validate the board.</p>

      <div className="board">
        {board.map((row, r) =>
          row.map((cell, c) => {
            const id = `${r}-${c}`;
            return (
              <input
                key={id}
                className={`cell ${conflicts.has(id) ? "conflict" : ""}`}
                value={cell}
                maxLength={1}
                onChange={(e) => handleChange(r, c, e.target.value)}
              />
            );
          })
        )}
      </div>

      <div className="buttons">
        <button className="validate-btn" onClick={validateSudoku}>
          Validate
        </button>
        <button className="clear-btn" onClick={clearBoard}>
          Clear
        </button>
      </div>

      {result && <div className="message">{result}</div>}
    </div>
  );
}
