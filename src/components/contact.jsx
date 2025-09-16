export default function Contact(){
    return (<>
        <div className="contact">
        <h2>Contact Us</h2>
        <p>Have a question? We'd love to hear from you.</p>
</div>
<div className="formm">
<form>
    <h3>Send us a message</h3>
    <p>Fill out the form below and we'll get back to you.</p>
    <label>Name</label>
    <br></br><br></br>
    <input placeholder="Your name" type="text" />
    <br></br><br></br>
    <label>Email</label>
    <br></br><br></br>
    <input type="email" placeholder="your.email@oexample.com" />
    <br></br><br></br>
    <label>Subject</label>
    <br></br><br></br>
    <input type="text" placeholder="What is this about?" />
    <br></br><br></br>
    <label>Message</label>
    <br></br><br></br>
    
    <input type="text" placeholder="Tell us more..." />
    <br></br>
    <br></br>
    <button className="butt">send message</button>
</form>


</div>
</>
    )
}