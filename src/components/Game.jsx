import React from "react";
import Entity from "./Entity";
import GameOver from "./GameOver";
import Log from "./Log";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------
  const [logMessages, setLogMessages] = React.useState([]);
  const [playerHealth, setPlayerHealth] = React.useState(100);
  const [monsterHealth, setMonsterHealth] = React.useState(100);
  const [moveCount, setMoveCount] = React.useState(0);

  // Determine game over state based on health values
  const gameOver = playerHealth <= 0 ? 'lost' : monsterHealth <= 0 ? 'won' : null;

  // Check if special attack is available (every 3 moves)
  const isSpecialAvailable = moveCount % 3 === 0 && moveCount > 0;

  // Function to handle monster attack
  const monsterAttack = () => {
    const monsterDamage = getRandomValue(8, 15);
    const newPlayerHealth = Math.max(0, playerHealth - monsterDamage);
    setPlayerHealth(newPlayerHealth);
    // Add monster log at the top
    setLogMessages(prev => [createLogAttack(false, monsterDamage), ...prev]);
    return newPlayerHealth;
  };

  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------

  const handleAttack = () => {
    if (gameOver) return;

    // Player attacks monster
    const playerDamage = getRandomValue(5, 12);
    const newMonsterHealth = Math.max(0, monsterHealth - playerDamage);
    setMonsterHealth(newMonsterHealth);
    // Add player log at the top
    setLogMessages(prev => [createLogAttack(true, playerDamage), ...prev]);

    // Increment move count
    setMoveCount(prev => prev + 1);

    // Monster attacks player (if monster is still alive)
    if (newMonsterHealth > 0) {
      monsterAttack();
    }
  };

  const handleSpecialAttack = () => {
    if (gameOver) return;
    
    // Check if special attack is available
    if (!isSpecialAvailable) {
      alert("Special attack is only available every 3 moves!");
      return;
    }

    // Player special attack
    const playerDamage = getRandomValue(8, 25);
    const newMonsterHealth = Math.max(0, monsterHealth - playerDamage);
    setMonsterHealth(newMonsterHealth);
    // Add player log at the top
    setLogMessages(prev => [createLogAttack(true, playerDamage), ...prev]);

    // Increment move count
    setMoveCount(prev => prev + 1);

    // Monster attacks player (if monster is still alive)
    if (newMonsterHealth > 0) {
      monsterAttack();
    }
  };

  const handleHeal = () => {
    if (gameOver) return;

    // Player heals
    const healing = getRandomValue(8, 15);
    const newPlayerHealth = Math.min(100, playerHealth + healing);
    setPlayerHealth(newPlayerHealth);
    // Add heal log at the top
    setLogMessages(prev => [createLogHeal(healing), ...prev]);

    // Increment move count
    setMoveCount(prev => prev + 1);

    // Monster attacks player
    const monsterDamage = getRandomValue(8, 15);
    const finalPlayerHealth = Math.max(0, newPlayerHealth - monsterDamage);
    setPlayerHealth(finalPlayerHealth);
    // Add monster log at the top
    setLogMessages(prev => [createLogAttack(false, monsterDamage), ...prev]);
  };

  const handleSurrender = () => {
    setPlayerHealth(0);
  };

  const restartGame = () => {
    setPlayerHealth(100);
    setMonsterHealth(100);
    setLogMessages([]);
    setMoveCount(0);
  };

  // ----------------------------------------------------------------------------------------------------------
  // MAIN TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return (
    <>
      <Entity
        player={'Your Health'}
        health={`${playerHealth}%`}
      />
      <Entity
        player="Monster Health"
        health={`${monsterHealth}%`}
      />

      {/* Game Over message - only show when game is over */}
      {gameOver && (
        <GameOver
          title={gameOver === 'won' ? "You Won!" : "You Lost!"}
          restartGame={restartGame}
        />
      )}
      

      {/* Controls - disable when game is over */}
      {!gameOver && (
      
        <section id="controls">
          <button 
            onClick={handleAttack} 
            disabled={gameOver !== null}
          >
            ATTACK
          </button>
          <button 
            onClick={handleSpecialAttack} 
            disabled={gameOver !== null || !isSpecialAvailable}
            style={{ opacity: !isSpecialAvailable ? 0.5 : 1 }}
          >
            SPECIAL !
          </button>
          <button 
            onClick={handleHeal} 
            disabled={gameOver !== null}
          >
            HEAL
          </button>
          <button 
            onClick={handleSurrender} 
            disabled={gameOver !== null}
          >
            SURRENDER
          </button>
        </section>
      )
    }

      <Log log={logMessages} />
    </>
  );
}

export default Game;