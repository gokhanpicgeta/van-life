import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import Footer from "./Footer"

const VANS_DATA = [
  {
    id: 1,
    name: "Modest Explorer",
    price: 60,
    description: "The perfect van to escape the daily grind and discover hidden gems in nature.",
    imageUrl: "https://assets.scrimba.com/advanced-react/react-router/modest-explorer.png",
    type: "simple"
  },
  {
    id: 2,
    name: "Beach Bum",
    price: 80,
    description: "Beach relaxation at its finest with plenty of space to pack out and enjoy the coastline.",
    imageUrl: "https://assets.scrimba.com/advanced-react/react-router/beach-bum.png",
    type: "rugged"
  },
  {
    id: 3,
    name: "Reliable Red",
    price: 100,
    description: "A no-nonsense, food-focused motorhome for the road warrior chef.",
    imageUrl: "https://assets.scrimba.com/advanced-react/react-router/reliable-red.png",
    type: "luxury"
  },
  {
    id: 4,
    name: "Dreamfinder",
    price: 65,
    description: "Spacious van with a pop-up roof. Great for stargazing and camping lovers.",
    imageUrl: "https://assets.scrimba.com/advanced-react/react-router/dreamfinder.png",
    type: "simple"
  },
  {
    id: 5,
    name: "The Cruiser",
    price: 120,
    description: "A luxury van with premium amenities and stunning interiors for the ultimate road trip.",
    imageUrl: "https://assets.scrimba.com/advanced-react/react-router/the-cruiser.png",
    type: "luxury"
  },
  {
    id: 6,
    name: "Green Wonder",
    price: 90,
    description: "An eco-friendly van perfect for sustainable travelers and nature enthusiasts.",
    imageUrl: "https://assets.scrimba.com/advanced-react/react-router/green-wonder.png",
    type: "rugged"
  }
]

export default function Vans() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favoriteVans")
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem("favoriteVans", JSON.stringify(favorites))
  }, [favorites])

  const toggleFavorite = (vanId) => {
    setFavorites(prev =>
      prev.includes(vanId)
        ? prev.filter(id => id !== vanId)
        : [...prev, vanId]
    )
  }

  const isFavorited = (vanId) => favorites.includes(vanId)

  return (
    <>
      <nav>
        <h1>#VANLIFE</h1>
        <Link className="aboutLink" to="/about"><span>About</span></Link>
        <Link className="vansLink" to="/vans"><span>Vans</span></Link>
      </nav>
      <div className="vansContainer">
        <h2>Explore our van collection</h2>
        <div className="vansGrid">
          {VANS_DATA.map(van => (
            <div key={van.id} className="vanCard">
              <div className="vanImageContainer">
                <img src={van.imageUrl} alt={van.name} className="vanImage" />
                <button
                  className={`favoriteBtn ${isFavorited(van.id) ? "favorited" : ""}`}
                  onClick={() => toggleFavorite(van.id)}
                  title={isFavorited(van.id) ? "Remove from favorites" : "Add to favorites"}
                >
                  ♥
                </button>
              </div>
              <div className="vanInfo">
                <h3>{van.name}</h3>
                <p className="vanPrice">${van.price}/day</p>
                <p className="vanType">{van.type}</p>
                <p className="vanDescription">{van.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  )
}
