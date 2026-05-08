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
                <h2>Your Favorite Vans</h2>
                <p>You haven't added any vans to your favorites yet.</p>
                <Link to="/vans"><button>Browse Vans</button></Link>
            </div>
            <Footer/>
        </>
    )
}
