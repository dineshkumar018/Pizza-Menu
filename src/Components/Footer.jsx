import React, { Fragment } from 'react'

const Footer = () => {
  const hour = new Date().getHours();
  const openHour = 11;
  const closeHour = 23;

  const isOpen = (hour >= openHour && hour<closeHour);


  return (
    <footer className="footer">
  {isOpen ? (
    <div className="order">
      <p>
        We are open until {closeHour}:00, Come visit us or Order online
      </p>
      <button className="btn">Order</button>
    </div>
  ) : (
    <p>
      We serve you between {openHour}:00 to {closeHour}:00.
    </p>
  )}
</footer>

  )
}

export default Footer