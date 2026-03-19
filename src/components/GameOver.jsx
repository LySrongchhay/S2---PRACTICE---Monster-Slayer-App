import React from 'react'

const EndGame = ({title, restartGame}) => {
  return (
    <div>
      <section className="container">
        <h2>Game Over!</h2>
        <h3>{title}</h3>
        <button onClick={restartGame}>Start New Game</button>
    </section>
    </div>
  )
}

export default EndGame