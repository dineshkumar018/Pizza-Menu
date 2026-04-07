import React from 'react'

const Header = () => {
  const style = {color:"red",fontSize:"48px",textTransform:"upperCase"};
  return (
    <header className='header'>
      <h1 style={style}>First React Pizza Co.</h1>
    </header>
    
  )
}

export default Header