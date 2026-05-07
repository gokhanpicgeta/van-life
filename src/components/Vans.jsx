import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import Footer from "./Footer"

const vans = [
    { id: 1, name: "Modest Explorer", price: 60, type: "simple", description: "The Modest Explorer is a van designed for the minimalist. It has a simple design and is perfect for those who want to enjoy the open road without any frills." },
    { id: 2, name: "Beach Bum", price: 80, type: "rugged", description: "Cruise to the beach in style with the Beach Bum. This van is perfect for those who love the sun, the sand, and the surf." },
    { id: 3, name: "Reliable Red", price: 100, type: "simple", description: "The Reliable Red is a van you can count on. It has a sturdy build and is perfect for long road trips." },
    { id: 4, name: "Dreamfinder", price: 65, type: "simple", description: "The Dreamfinder is the perfect van for those who want to explore the world. It has a spacious interior and is perfect for long road trips." },
    { id: 5, name: "The Comfy Cruiser", price: 90, type: "luxury", description: "The Comfy Cruiser is a van that prioritizes comfort. It has a luxurious interior and is perfect for those who want to travel in style." },
    { id: 6, name: "Green Wonder", price: 70, type: "rugged", description: "The Green Wonder is a van built for off-road adventures. It has a rugged exterior and is perfect for those who love to explore the great outdoors." },
    { id: 7, name: "The Lux", price: 150, type: "luxury", description: "The Lux is the ultimate van experience. It has every amenity you could want and is perfect for those who want to travel in the lap of luxury." },
    { id: 8, name: "Wilderness Seeker", price: 75, type: "rugged", description: "The Wilderness Seeker is a van designed for adventure. It has a rugged build and is perfect for those who love to explore the wilderness." },
]

export default function Vans() {
    const [showBackToTop, setShowBackToTop] = useState(false)

    useEffect(() => {
        function handleScroll() {
            setShowBackToTop(window.scrollY > 300)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    function scrollToTop() {
        window.scrollTo({ top: 0, behavior: "smooth" })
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
                    {vans.map(van => (
                        <div key={van.id} className="vanCard">
                            <div className="vanCardInfo">
                                <h3>{van.name}</h3>
                                <p className="vanPrice"><span>${van.price}</span>/day</p>
                                <p className="vanDescription">{van.description}</p>
                                <span className={`vanType vanType--${van.type}`}>{van.type}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {showBackToTop && (
                <button className="backToTop" onClick={scrollToTop} aria-label="Back to top">
                    &#8679;
                </button>
            )}
            <Footer />
        </>
    )
}
