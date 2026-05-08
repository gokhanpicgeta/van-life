import { Link } from "react-router-dom"
import Footer from "./Footer"

export default function Reviews(){
    return(
        <>
            <nav>
                <h1>#VANLIFE</h1>
                <Link className="aboutLink" to="/about"><span>About</span></Link>
                <Link className="vansLink" to="/vans"><span>Vans</span></Link>
            </nav>
            <div className="reviewsBody">
                <h2>Customer Reviews</h2>
                <div className="reviewsContainer">
                    <div className="reviewCard">
                        <p className="reviewText">"Amazing experience! The van was clean and comfortable. Highly recommend #VANLIFE for your next road trip."</p>
                        <p className="reviewAuthor">- Sarah M.</p>
                    </div>
                    <div className="reviewCard">
                        <p className="reviewText">"Best rental service ever. Great customer support and the vans are in excellent condition."</p>
                        <p className="reviewAuthor">- John D.</p>
                    </div>
                    <div className="reviewCard">
                        <p className="reviewText">"Made our family vacation unforgettable. The van had everything we needed for a comfortable journey."</p>
                        <p className="reviewAuthor">- Emily R.</p>
                    </div>
                </div>
            </div>
            <Footer/>
        </>
    )
}
