import './App.css'
import Header from './components/Header.jsx'
import About from './components/About'
import Department from './components/Department'
import Review from './components/Review'
import Apply from './components/Apply'
import Footer from './components/Footer'

function App() {
  
  return (
    <div className='start'>
        <Header />
        <main>
          {/* about */}
          <About />
          {/* deparment */}
          <Department/>
          {/* reviews */}
          <Review/>
          {/* apply */}
          <Apply />
        </main>
        <Footer />
    </div>
  )
}

export default App
