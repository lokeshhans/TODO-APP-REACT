import React, { useState } from "react";
import Cards from "../Cards/cards";
import "./Grid.css";
import { ToastContainer, toast } from "react-toastify";

function isWinner(board, symbol) {
  if (board[0] == board[1] && board[1] == board[2] && board[2] == symbol)
    return symbol;
  if (board[3] == board[4] && board[4] == board[5] && board[5] == symbol)
    return symbol;
  if (board[6] == board[7] && board[7] == board[8] && board[8] == symbol)
    return symbol;

  if (board[0] == board[3] && board[3] == board[6] && board[3] == symbol)
    return symbol;
  if (board[1] == board[4] && board[4] == board[7] && board[4] == symbol) return symbol;
  if (board[2] == board[5] && board[5] == board[8] && board[5] == symbol) return symbol;

  if (board[0] == board[4] && board[4] == board[8] && board[4] == symbol) return symbol;
  if (board[2] == board[4] && board[4] == board[6] && board[4] == symbol) return symbol;


  return "";
}

function Grid({ numberCards }) {
  const [turn, setTurn] = useState(true);
  const [board, setBoard] = useState(Array(numberCards).fill(""));
  const [winner, setWinner] = useState(null);

  function Play(index) {
    console.log("play move", index);
    if (turn == true) {
      board[index] = "O";
    } else {
      board[index] = "X";
    }
    const win = isWinner(board, turn ? "O" : "X");
    if (win ) {
      setWinner(win);
      toast.success(`Congratulation ${win} win the Game !!`);
    }
    setBoard([... board]);
    setTurn(!turn);
  }

  function resetGame() {
    setBoard(Array(numberCards).fill(""));
    setWinner(null);
    setTurn(true);
  }
  return (
    <>
      {winner && (
        <div className="resultGame">
          <h1 className="highlight">Winner is : {winner}</h1>
          <button className="reset" onClick={resetGame}>
            Reset Game
          </button>
          <ToastContainer />
        </div>
      )}
      <h1 className="highlight">Current Turn : {turn ? "O" : "X"} </h1>
      <div className="grid">
        {board.map((value, idx) => {
          return <Cards gameEnded= {winner ? true : false} onPlay={Play} player={value} key={idx} index={idx} />;
        })}
      </div>
    </>
  );
}

export default Grid;
