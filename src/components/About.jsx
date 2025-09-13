import React from 'react'
import technicalImage from '../assets/technical.jpg'

const About = () => {
  return (
    <section className='aboutSection' id='about'>
      <img src={technicalImage} alt='hero' width={200} height={200} className='banner'/>
      <div>
        <h2>The Most Trusted Web Design Company in Coimbatore for 8 Years</h2>
        <h3>Do you get hold of the millions of online traffic? You've landed in the right place.</h3>
        <p>ProPlus Logics is a reputed web development company in Coimbatore, Tamilnadu that has served different businesses from different industries in India and overseas over eight years. From designing logos to developing complex websites and software as well as doing complete digital marketing, we do everything that can help you beat your competition and make an impact on the market.</p>
      </div>
    </section>
  )
}

export default About