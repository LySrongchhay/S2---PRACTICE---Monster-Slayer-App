import React from 'react'

const Entity = ({player, health}) => {
  return (
    <div>
      <section className="container">
        <h2>{player}</h2>
        <div className="healthbar">
          <div style={{width: health}} className="healthbar__value"></div>
        </div>
      </section>
    </div>
  )
}

export default Entity