import { useState } from "react"
import { Link } from "react-router-dom"
import Footer from "./Footer"

const vansData = [
    { id: 1, name: "Modest Explorer", price: 60, type: "simple", description: "A simple van for a simple life." },
    { id: 2, name: "Beach Bum", price: 80, type: "rugged", description: "Embrace the surf and sun lifestyle." },
    { id: 3, name: "Reliable Red", price: 100, type: "luxury", description: "Comfort and style on the open road." },
    { id: 4, name: "Dreamfinder", price: 65, type: "simple", description: "Find your dreams on the road less traveled." },
    { id: 5, name: "The Cruiser", price: 120, type: "luxury", description: "Luxury van life experience awaits you." },
]

export default function Vans() {
    const [favorites, setFavorites] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("vanFavorites")) || []
        } catch {
            return []
        }
    })

    function toggleFavorite(id) {
        setFavorites(prev => {
            const updated = prev.includes(id)
                ? prev.filter(f => f !== id)
                : [...prev, id]
            localStorage.setItem("vanFavorites", JSON.stringify(updated))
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
            <div className="vansBody">
                <h2>Explore our van options</h2>
                <div className="vansList">
                    {vansData.map(van => (
                        <div key={van.id} className="vanCard">
                            <button
                                className={`favoriteBtn${favorites.includes(van.id) ? " favorited" : ""}`}
                                onClick={() => toggleFavorite(van.id)}
                                aria-label={favorites.includes(van.id) ? "Remove from favorites" : "Add to favorites"}
                            >
                                ♥
                            </button>
                            <div className="vanInfo">
                                <h3>{van.name}</h3>
                                <p>{van.description}</p>
                                <div className="vanFooter">
                                    <span className="vanPrice">${van.price}/day</span>
                                    <span className={`vanType ${van.type}`}>{van.type}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </>
    )
}
