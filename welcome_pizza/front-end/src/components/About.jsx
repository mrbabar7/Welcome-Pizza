import { FaFacebook } from "react-icons/fa";
import { AiFillTikTok } from "react-icons/ai";
import { MdDangerous } from "react-icons/md";
import { useNavigate } from "react-router-dom";
const About=()=>{
  const navigate = useNavigate();
    return(
        <>
      <div className="container col-xxl-8 px-4 px-md-0">
    <div className="row flex-lg-row-reverse flex-md-row-reverse  bn-img-query">
      <div className="col-10 col-md-6 col-lg-6 ">
      <div className="imgfleximg text-center">
            <img src='/src/images/abkbabar.jpg'
 className="d-block mx-lg-auto img-fluid  borderRadius" alt="Bootstrap Themes" width="100%" height="100%" loading='lazy'/>
        </div>
      </div>
      <div className="col-lg-6 col-md-6 bannerdivimg ">
      <h1 className="licolortwo fs-2 display-5 fw-bolder  lh-1 mb-3">WHO AM I?</h1>
      <h4 className="licolortwo display-5 fw-bolder  lh-1 mb-3">Muhammad Abu Bakar Khan Babar</h4>
        <p className=" fw-normal licolortwo">A passionate Software Engineering developer, and the proud creator of this online pizza ordering platform. This project is not just about food—it's about combining technology,
         user experience, and a love for solving real-world problems through clean code.</p>
         <h1 className="licolortwo display-5 fw-bold  lh-1 mb-3">Why I Built This App?</h1>
         <p className=" fw-normal licolortwo">As part of my software engineering journey, I wanted to create a web application that:<br/>
         1. Solves a real-world problem.<br/>
        2. Enhances user experience with modern tools.<br/>
         2. Helps me grow as a full-stack developer.</p>
         <p className=" fw-normal licolortwo">This pizza app showcases my ability to develop and deploy a complete full-stack solution that’s functional, secure, and user-friendly.</p>
      </div>
    </div>
  </div>
              <div className="position-relative overflow-hidden p-3  m-md-3 text-center bg-body-tertiary">
    <div className="  mx-auto my-5">
      <h1 className="licolortwo display-5 fs-2 fw-bold">Let's Connect!</h1>
      <h3 className="fw-normal text-muted fs-5 mb-3">Feel free to reach out if you have feedback, suggestions, or just want to talk tech!</h3>
      <h6 className="fw-bold  mb-3 licolorpara">Email: abubakarkhanbabar838@gmail.com</h6>
      <h6 className="fw-bold  mb-3 licolorpara">LinkedIn: your-linkedin-profile</h6>
      <div className="links ">
      <a href="https://web.facebook.com/abkkhan.crickter" target="_blank" rel="noreferrer" ><FaFacebook/></a>
      <a href="https://www.tiktok.com/@mr.babar652?_t" target="_blank" rel="noreferrer" style={{color:'black'}}><AiFillTikTok/></a> 
        
        </div> 
    </div>
    <div className="systemline"></div>
  </div>
  <div className="position-relative overflow-hidden p-3  m-md-3 text-center bg-body-tertiary">
    <div className="systemmanagement">
    <MdDangerous/> <MdDangerous/> <MdDangerous/>
    </div>
    <div className="  mx-auto my-3 ">
     
  <h1 className="licolortwo  fw-bold fs-2  lh-1 mb-3">System Management - Admin Panel</h1>
  <h6 className="fw-bold  mb-3 licolorpara">User should avoid!</h6>
  <div className="card-body">
  <button type="button" className="mybtnfour" onClick={()=>navigate('/password')}>Admin...</button>
  </div>
  </div>
  </div>
 
  
        </>
    )
}
export default About;