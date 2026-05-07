import { Link } from "react-router-dom"
import Footer from "./Footer"

export default function Favorites(){
    return(
        <>
            <nav>
                <h1>#VANLIFE</h1>
                <Link className="aboutLink" to="/about"><span>About</span></Link>
                <Link className="vansLink" to="/vans"><span>Vans</span></Link>
            </nav>
            <div className="favoritesBody">
                <h1>Your Favorite Vans</h1>
                <p>Save your favorite vans here for easy access later.</p>
                <p style={{marginTop: "20px", color: "#999"}}>No favorites yet. Start exploring vans to add them to your list!</p>
            </div>
            <Footer/>
        </>
    )
}
