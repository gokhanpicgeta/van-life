import { useState } from "react"
import { Link } from "react-router-dom"
import Footer from "./Footer"
import vans from "../data/vans"

function getFavourites() {
    try {
        return JSON.parse(localStorage.getItem("favouriteVans")) || []
    } catch {
        return []
    }
}

function saveFavourites(ids) {
    localStorage.setItem("favouriteVans", JSON.stringify(ids))
}

export default function Vans() {
    const [favourites, setFavourites] = useState(getFavourites)

    function toggleFavourite(id) {
        setFavourites(prev => {
            const next = prev.includes(id)
                ? prev.filter(f => f !== id)
                : [...prev, id]
            saveFavourites(next)
            return next
        })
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
                <div className="vansList">
                    {vans.map(van => (
                        <div key={van.id} className="vanCard">
                            <button
                                className={`favouriteBtn${favourites.includes(van.id) ? " favouriteBtn--active" : ""}`}
                                onClick={() => toggleFavourite(van.id)}
                                aria-label={favourites.includes(van.id) ? "Remove from favourites" : "Add to favourites"}
                            >
                                &#9829;
                            </button>
                            <div className="vanCardBody">
                                <h3>{van.name}</h3>
                                <p>{van.description}</p>
                                <span className="vanType">{van.type}</span>
                            </div>
                            <div className="vanCardFooter">
                                <span className="vanPrice">${van.price}<span>/day</span></span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </>
    )
}
