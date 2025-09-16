
import { useParams, Link } from "react-router-dom";

function About() {
    

    const userList = [
        {
            id:1,
            name: "Sarah Johnson",
            course:"Full Stack Developer",
            About: "Passionate full-stack developer with 5+ years of experience in React, Node.js, and cloud technologies. I love building scalable web applications and contributing to open-source projects.",
           image:"/public/images/Sarah-Johnson-Final-thumbnail.jpg"
        },
        {
            id:2,
            name: "Michael Chen",
            course:"Frontend Specialist",
              About: "Frontend enthusiast specializing in modern React applications and user experience design. I focus on creating beautiful, accessible, and performant web interfaces.",
              image:"/public/images/image.jpeg",
        },
        {
            id:3,
            name: "Emily Rodriguez",
          course:"DevOps Engineer",
            About: "DevOps engineer with expertise in cloud infrastructure, CI/CD pipelines, and container orchestration. I help teams deploy and scale applications efficiently.",
            image:"/public/images/681801_06082023231233.jpeg",
        }
    ]

    return (<>
    <div className="team">
     <h1> Our Team</h1>
   
  
     <p>Meet our developers</p>
     </div>
     <div className="users">
     {userList?.map((userData) => (
        <div className="user" key={userData.id}>
             <img
              src={userData.image}
              style={{
                width: "150px",
                height: "150px",
                objectFit: "cover",   // face crop nicely ஆகும்
                borderRadius: "50%",  // round shape
                border: "2px solid #ccc" // optional outline
              }}
             />
 
            <h3> {userData.name} </h3>
        
            <p> {userData.course} </p>
            <p>{userData.About}</p>
           
           

            <p><strong>Skills:</strong></p>
            <button>Reacte</button>
            <button>Node.js</button>
            <button>TypeScript</button>
            <button>AWS</button>
            <button>MongoDB</button>
            <button>GraphQL</button>

             <Link to={`/user/${userData.id}`}><button className="btn">view Profile</button></Link>
        </div>
     ) )}
</div>
    </>  );
}

export default About;