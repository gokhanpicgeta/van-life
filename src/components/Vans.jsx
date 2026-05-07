import { useState } from "react"
import { Link } from "react-router-dom"
import Footer from "./Footer"

const vansData = [
    { id: 1, name: "Modest Explorer", price: 60, type: "simple", description: "The Modest Explorer is a van designed for the simple life. It has a comfortable bed, a small kitchen, and a bathroom. It's perfect for solo travelers or couples who want to hit the road without breaking the bank." },
    { id: 2, name: "Beach Bum", price: 80, type: "rugged", description: "The Beach Bum is a van designed for the beach lover. It has a surfboard rack, a outdoor shower, and a cooler. It's perfect for surfers, beach volleyball players, and anyone who loves the beach." },
    { id: 3, name: "Reliable Red", price: 100, type: "luxury", description: "The Reliable Red is a van designed for the luxury traveler. It has a comfortable bed, a full kitchen, and a bathroom. It's perfect for couples or small families who want to travel in style." },
    { id: 4, name: "Dreamfinder", price: 75, type: "simple", description: "The Dreamfinder is a van designed for the dreamer. It has a comfortable bed, a small kitchen, and a bathroom. It's perfect for solo travelers or couples who want to explore the world." },
    { id: 5, name: "The Cruiser", price: 120, type: "rugged", description: "The Cruiser is a van designed for the adventurer. It has a roof rack, a winch, and a skid plate. It's perfect for off-road enthusiasts who want to explore the great outdoors." },
]

const typeColors = {
    simple: { bg: "#E17654", text: "white" },
    rugged: { bg: "#115E59", text: "white" },
    luxury: { bg: "#161616", text: "white" },
}

function getInitialFavorites() {
    try {
        return JSON.parse(localStorage.getItem("vanFavorites") || "[]")
    } catch {
        return []
    }
}

export default function Vans() {
    const [favorites, setFavorites] = useState(getInitialFavorites)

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
            <div className="vansContainer">
                <h2>Explore our van options</h2>
                <div className="vansList">
                    {vansData.map(van => {
                        const isFavorited = favorites.includes(van.id)
                        const typeStyle = typeColors[van.type]
                        return (
                            <div key={van.id} className="vanCard">
                                <button
                                    className={`favoriteBtn${isFavorited ? " favorited" : ""}`}
                                    onClick={() => toggleFavorite(van.id)}
                                    aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
                                >
                                    {isFavorited ? "♥" : "♡"}
                                </button>
                                <div className="vanInfo">
                                    <h3>{van.name}</h3>
                                    <p className="vanPrice">${van.price}<span>/day</span></p>
                                    <p className="vanDescription">{van.description}</p>
                                    <span
                                        className="vanType"
                                        style={{ backgroundColor: typeStyle.bg, color: typeStyle.text }}
                                    >
                                        {van.type}
                                    </span>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
            <Footer />
        </>
    )
}
