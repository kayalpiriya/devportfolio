import { Link, useParams } from "react-router-dom";

function UserDetails() {
    const userList = [
        {
            id:1,
            name: "Sarah Johnson",
            course:"Full Stack Developer",
            About: "Passionate full-stack developer with 5+ years of experience in React, Node.js, and cloud technologies. I love building scalable web applications and contributing to open-source projects.",
             image:"/images/Sarah-Johnson-Final-thumbnail.jpg",
        },
        {
            id:2,
            name: "Michael Chen",
          course:"Frontend Specialist",
            About: "Frontend enthusiast specializing in modern React applications and user experience design. I focus on creating beautiful, accessible, and performant web interfaces.",
            image:"/images/image.jpeg",

        },
        {
            id:3,
            name: "Emily Rodriguez",
          course:"DevOps Engineer",
            About: "DevOps engineer with expertise in cloud infrastructure, CI/CD pipelines, and container orchestration. I help teams deploy and scale applications efficiently.",
            image:"/images/681801_06082023231233.jpeg",
        }
    ]
const {id} = useParams();
const user = userList.find((u) => u.id === Number(id));

if(!user) {
    return <h2> User is Not Found </h2>
}

    return ( 
    <>
    <div className="back">
 <Link to="/About" >⬅️ back to developer </Link>
 </div>
    <div className="details-box">
    <img
        src={user.image}
        alt={user.name}
        style={{
          width: "180px",
          height: "180px",
          borderRadius: "50%",
          objectFit: "cover",
          marginBottom: "15px",
          border: "3px solid #ccc",
        }}
      />
    <div className="details-text">
        <h2> {user.name} </h2>
        <h3>  {user.course}  </h3>
        <p> {user.About} </p>
        </div>
    </div>
    <div className="skills">
        <h3>Technical Skills</h3>
        <button>Reacte</button>
            <button>Node.js</button>
            <button>TypeScript</button>
            <button>AWS</button>
            <button>MongoDB</button>
            <button>GraphQL</button>
    </div>

    <h3 className="featured">Featured Projects</h3>
    <div className="featureee">
    <div className="commerce">
   
        <h4>E-commerce Platform</h4>
        
        <p>A full-stack e-commerce solution built with React and Node.js, featuring real-time inventory management and payment processing.</p>
        <h5><strong>Technologies:</strong></h5>
        <button><strong>React</strong></button>
        <button><strong>Node.js</strong></button>
        <button><strong>MongoDB</strong></button>
        <button><strong>Stripe API</strong></button>
        
            <button className="btunn">View on Github</button>
            </div>
            <div className="portfolio">
                <h4>Portfolio Website</h4>
                <p>A responsive portfolio website showcasing modern web design principles and smooth animations.</p>
                <h5><strong>Technologies:</strong></h5>
                <button><strong>Next.js</strong></button>
                <button><strong>Framer Motion</strong></button>
                <button><strong>Tailwind CSS</strong></button>
                <br></br>
                <button className="btunn">View on Github</button>
            </div>
            </div>
    </> );
}

export default UserDetails;