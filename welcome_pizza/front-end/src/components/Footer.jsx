import { FaFacebook } from "react-icons/fa";
import { AiFillTikTok } from "react-icons/ai";
import { IoLogoLinkedin } from "react-icons/io";
import { Link } from "react-router-dom";
import Feedback from "./Feedback";
import { useState } from "react";
const Footer =()=>{
    const [feedback,setFeedback] = useState(false);
    return(
        <>
          <div className="container footer-style">
          <div className="systemline"></div>
          <div className="footer-div">
          <div>
          <h2 className="fw-bold licolor">WELCOME PIZZA</h2>
          <ul style={{listStyle:'none'}}>
            <li className="footer-list"><Link to="/about" style={{textDecoration:'none',color:'#000039'}}>About Us</Link></li>
            <li className="footer-list"><Link to="/features" style={{textDecoration:'none',color:'#000039'}}>Features</Link></li>
          </ul>
          </div>
          <div>
          <h2 className="fw-bold licolor">CONTACT</h2>
          <ul style={{listStyle:'none'}}>
            <li className="footer-list"><p style={{textDecoration:'none',color:'#000039'}}>0307-6840971</p></li>
            <li className="footer-list"><a style={{textDecoration:'none',color:'#000039',cursor:'pointer'}} onClick={()=>setFeedback(true)}>Feedback</a></li>
          </ul>
          </div>
          </div>
          <div className="links ">
      <a href="https://web.facebook.com/abkkhan.crickter" target="_blank" rel="noreferrer" ><FaFacebook/></a>
      <a href="https://www.tiktok.com/@mr.babar652?_t" target="_blank" rel="noreferrer" style={{color:'black'}}><AiFillTikTok/></a> 
      <a href="https://www.linkedin.com/in/abu-bakar-khan-babar-645421360/" target="_blank" rel="noreferrer" style={{color:'black'}}><IoLogoLinkedin/></a>  
        </div> 
             <footer className="d-flex flex-wrap justify-content-between align-items-center py-4 my-3">
             <div className="col-md-6 d-flex align-items-center">
        <a href="/" className="mb-3 me-2 mb-md-0 text-body-secondary text-decoration-none lh-1" aria-label="Bootstrap">
        <svg className="bi" width="30" height="24" aria-hidden="true"><use xlinkHref="#bootstrap"></use></svg>
       </a> <h3 className="mb-3 mb-md-0 fs-6 fs-lg-5 text-body-primary">© 2025 Welcome Pizza, All rights reserved</h3> </div> 
       <div className="col-md-4 d-flex align-items-center">
        <a href="/" className="mb-3 me-2 mb-md-0 text-body-secondary text-decoration-none lh-1" aria-label="Bootstrap">
        <svg className="bi" width="30" height="24" aria-hidden="true"><use xlinkHref="#bootstrap"></use></svg>
       </a> <h3 className="mb-3 mb-md-0 fs-6 fs-lg-5 text-body-primary">Powered By: MR.BABAR</h3> </div> 
          </footer> 
          </div>
          {feedback && <Feedback setFeedback={setFeedback}></Feedback>}
        </>
    )
}
export default Footer;