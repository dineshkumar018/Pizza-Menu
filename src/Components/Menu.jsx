import React from 'react'
import Pizza from './Pizza'

const Menu = ({pizzaData}) => {
  return (
    <div className="menu">
        <h2>Our Menu</h2>
        <ul className="pizzas">
          { pizzaData && pizzaData.map((pizza,index) => (
          <Pizza 
            key={index}
            pizzaObj={pizza}
          />
        ))}
        </ul>
    </div>
  )
}

export default Menu