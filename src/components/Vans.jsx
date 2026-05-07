import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Footer from './Footer'

const VANS_DATA = [
  {
    id: 1,
    name: 'Modest Explorer',
    price: 60,
    description: 'The perfect van to start your adventures.',
    image: 'modest-explorer.jpg',
    type: 'simple'
  },
  {
    id: 2,
    name: 'The Road Cruiser',
    price: 80,
    description: 'Your home on the road for a comfortable journey.',
    image: 'road-cruiser.jpg',
    type: 'rugged'
  },
  {
    id: 3,
    name: 'The Streator Spot',
    price: 55,
    description: 'The perfect escape from the daily grind.',
    image: 'streator-spot.jpg',
    type: 'simple'
  },
  {
    id: 4,
    name: 'Van Gogh',
    price: 100,
    description: 'A luxury experience on four wheels.',
    image: 'van-gogh.jpg',
    type: 'luxury'
  },
  {
    id: 5,
    name: 'Awaken',
    price: 65,
    description: 'Feel the freedom of the open road.',
    image: 'awaken.jpg',
    type: 'rugged'
  },
  {
    id: 6,
    name: 'Thriftaway',
    price: 45,
    description: 'The most affordable van rental experience.',
    image: 'thriftaway.jpg',
    type: 'simple'
  }
]

export default function Vans() {
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const stored = localStorage.getItem('favorites')
    if (stored) {
      setFavorites(JSON.parse(stored))
    }
  }, [])

  const toggleFavorite = (vanId) => {
    setFavorites(prev => {
      let updated
      if (prev.includes(vanId)) {
        updated = prev.filter(id => id !== vanId)
      } else {
        updated = [...prev, vanId]
      }
      localStorage.setItem('favorites', JSON.stringify(updated))
      return updated
    })
  }

  return (
    <>
      <nav>
        <h1>#VANLIFE</h1>
        <Link className="aboutLink" to="/about"><span>About</span></Link>
        <Link className="vansLink" to="/vans"><span>Vans</span></Link>
      </nav>
      <div className="vans-container">
        <h2>Explore our vans</h2>
        <div className="vans-grid">
          {VANS_DATA.map(van => (
            <div key={van.id} className="van-card">
              <div className="van-image-container">
                <div className="van-image-placeholder">{van.name}</div>
              </div>
              <h3>{van.name}</h3>
              <p className="van-description">{van.description}</p>
              <div className="van-footer">
                <span className="van-price">${van.price}/day</span>
                <button
                  className={`favorite-btn ${favorites.includes(van.id) ? 'favorited' : ''}`}
                  onClick={() => toggleFavorite(van.id)}
                  aria-label={favorites.includes(van.id) ? 'Remove from favorites' : 'Add to favorites'}
                >
                  ❤
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  )
}
