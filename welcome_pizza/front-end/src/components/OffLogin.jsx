import { RiBlazeFill } from "react-icons/ri";
import { IoMdArrowBack } from "react-icons/io";
const OffLogin =({setLoginShow,loginShow})=>{

    return(
        <>
        <div className="login">
                <div className="name-top-marg">
                    <div>
                    <h1 className="welcome"><RiBlazeFill/>WELCOME PIZZA</h1>
                    </div>
                     <div className="believe">
                     <p >BELIEVE THAT</p>
                     </div>
                </div>
                 
            <nav className="navbar mycss" aria-label="Tenth navbar example">
            {loginShow === 'login' &&          
    <div className="container-fluid padd">
         <h6 className="welcomemarg">Don't have an Account!</h6>
      <button type="button" className="btn btn-light" onClick={()=>setLoginShow('signup')}>Signup</button> 
   
    </div> }
    {loginShow === 'signup' &&
    <div className="container-fluid padd">
    <h6 className="welcomemarg">Already have an Account!</h6>
 <button type="button" className="btn btn-light" onClick={()=>setLoginShow('login')} >Login</button> 

</div>

 } 
 {loginShow === 'forget' && 
     <div className="container-fluid padd">
    <h6 className="welcomemarg">Forgot Password!</h6>
    <button type="button" onClick={()=>setLoginShow('login')} style={{backgroundColor:'transparent', color:'white'}}><IoMdArrowBack/></button> 
</div>
}
  </nav>
            </div>
        </>
    )
}
export default OffLogin;