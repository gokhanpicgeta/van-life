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
                <p>Check out the vans you've saved for your next adventure.</p>
            </div>
            <Footer />
        </>
    )
}
