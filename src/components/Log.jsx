import React from 'react'

const Log = ({log}) => {
  return (
    <div>
      <section id="log" className="container">
      <h2>Battle Log</h2>
      <ul>
        {log.map((logMessage, index) => {
          return <li key={index}>
            <span className={logMessage.isPlayer ? 'log--player' : 'log--monster'}>
              {logMessage.isPlayer ? 'Player ' : 'Monster '}
            </span>
            <span className={logMessage.isDamage ? 'log--damage' : 'log--heal'}>{logMessage.isDamage ? 'attacked for' : 'healed for'}
              <span>{logMessage.text}</span>
            </span>
          </li>
          
        })}
      </ul>
      {/* <ul>
        <li>
          <span>Player</span>
          <span> heals for 
            <span class="log--heal">12</span>
          </span>
        </li>
        <li>
          <span>Monster</span>
          <span> attaked for <span class="log--damage">45</span></span>
        </li>
      </ul> */}
    </section>
    </div>
  )
}

export default Log