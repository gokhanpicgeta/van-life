import { Link } from "react-router-dom"
import Footer from "./Footer"

export default function Favorites(){
    return(
        <>
            <nav>
                <h1>#VANLIFE</h1>
                <Link className="aboutLink" to="/about"><span>About</span></Link>
                <Link className="vansLink" to="/vans"><span>Vans</span></Link>
                <Link className="favoritesLink" to="/favorites"><span>Favorites</span></Link>
            </nav>
            <div className="favoritesBody">
                <h1>Your Favorite Vans</h1>
                <p>Save your favorite vans to easily find them later.</p>
                <div className="favoritesContainer">
                    <p className="emptyMessage">No favorite vans yet. Start adding your favorites!</p>
                </div>
            </div>
            <Footer/>
        </>
    )
}
