import React from 'react'

const Pizza = ({pizzaObj}) => {
  const {photoName,name,ingredients,price,soldOut} = pizzaObj;
  return (
    <li className={`pizza ${soldOut ? "sold-out" : ""}`}>
        <img src={photoName} alt={name} />
        <div>
          <h2>{name}</h2>
        <p>{ingredients}</p>
        <span>{soldOut ? "Sold Out" : price}</span>
        </div>
    </li>
  )
}

export default Pizza