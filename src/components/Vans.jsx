import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import Footer from "./Footer"

const VANS_DATA = [
    { id: 1, name: "Modest Explorer", price: 60, type: "simple", description: "The Modest Explorer is a van designed for the traveler who wants a simple, no-frills experience." },
    { id: 2, name: "Beach Bum", price: 80, type: "rugged", description: "Surf's up! The Beach Bum is your ticket to a beachy, van-life adventure." },
    { id: 3, name: "Reliable Red", price: 100, type: "luxury", description: "Luxury meets reliability in the Reliable Red. Perfect for long road trips." },
    { id: 4, name: "Dreamfinder", price: 65, type: "simple", description: "Find your dream adventure in the Dreamfinder. Cozy and comfortable." },
    { id: 5, name: "The Cruiser", price: 120, type: "luxury", description: "Cruise in style with The Cruiser. Top-of-the-line amenities for the discerning traveler." },
    { id: 6, name: "Wanderer", price: 75, type: "rugged", description: "Built for the off-road adventurer, the Wanderer can handle any terrain." },
]

export default function Vans() {
    const [favorites, setFavorites] = useState(() => {
        const stored = localStorage.getItem("vanFavorites")
        return stored ? JSON.parse(stored) : []
    })

    useEffect(() => {
        localStorage.setItem("vanFavorites", JSON.stringify(favorites))
    }, [favorites])

    function toggleFavorite(id) {
        setFavorites(prev =>
            prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
        )
    }

    return (
        <>
            <nav>
                <h1>#VANLIFE</h1>
                <Link className="aboutLink" to="/about"><span>About</span></Link>
                <Link className="vansLink" to="/vans"><span>Vans</span></Link>
            </nav>
            <div className="vansPage">
                <h2>Explore our van options</h2>
                <div className="vansGrid">
                    {VANS_DATA.map(van => (
                        <div key={van.id} className="vanCard">
                            <button
                                className={`favoriteBtn${favorites.includes(van.id) ? " favorited" : ""}`}
                                onClick={() => toggleFavorite(van.id)}
                                aria-label={favorites.includes(van.id) ? "Remove from favorites" : "Add to favorites"}
                            >
                                {favorites.includes(van.id) ? "♥" : "♡"}
                            </button>
                            <div className="vanInfo">
                                <h3>{van.name}</h3>
                                <span className={`vanType ${van.type}`}>{van.type}</span>
                                <p>{van.description}</p>
                                <p className="vanPrice"><strong>${van.price}</strong>/day</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </>
    )
}
