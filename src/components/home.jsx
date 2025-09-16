import { Link } from "react-router-dom";
import '../components/style/home.css'
export default function Home() {
    return (<>
        <div className="home">
            <h1>Welcome to DevPortfolio</h1>
            <p>Discover amazing developers, explore their projects, and connect with the tech <br></br> community.</p>

            <Link to="/about"><button>Explore Developers ➡️</button></Link>
            <Link to="/contact"><button>Get In touch</button></Link>
        </div>

        <div className="homee">
            <h2>Why Choose Our Platform?</h2>
            <p>A modern platform showcasing the best developers and their projects.</p>
        </div>

        <div className="cards">
        <div className="card">
              <div className="icon">{"<>"}</div>

            <h3>Quality Projects</h3>
            <p>Explore high-quality projects built by experienced developers.</p>

        </div>

        <div className="card">
              <div className="icon">{""}</div>

            <h3>Talented Developers</h3>
            <p>Connect with skilled developers from various backgrounds</p>

        </div>
        <div className="card">
              <div className="icon">{""}</div>

            <h3>Modern Technology</h3>
            <p>Discover projects built with cutting-edge technologies.</p>

        </div>

        </div>
    </>


    )
}