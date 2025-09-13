import React from 'react'
import heroImage from '../assets/hero.jpg'

const Header = () => {
  return (
    <header className='header'>
      {/* proplus title logo */}
        <img src={heroImage} alt='hero' width={50} height={50} className='logo'/>
        <nav className='navBar'>
            <a href='#about'>about</a>
            <a href='#department'>deparment</a>
            <a href='#reviews'>reviews</a>
            <a href='#apply'>apply</a>
            <a href='#footer'>footer</a>
        </nav>
    </header>
  )
}

export default Header