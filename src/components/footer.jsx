import { Link } from "react-router-dom"
export default function Footer(){
    return(<>
      <footer className="foot">
        <div>
        {/* <h2>DevPortfolio</h2> */}
        <p>A modern portfolio showcasing amazing developers and their<br></br> work. Connect with talented individuals and explore their<br></br> projects.</p>
        </div>
        <div>
            <h3>Quick Links</h3>
            <li><Link to = "/">Home</Link></li>
            <li><Link to ="/about">About</Link></li>
            <li><Link to = "/contact">contact</Link></li>
        </div>
        <div>
            <h3>Follow Us</h3>
        </div>
        <br></br>
        

      </footer>
     
   <p className="copyright">© 2024 DevPortfolio. All rights reserved.</p>
   
      </>
    )
}


