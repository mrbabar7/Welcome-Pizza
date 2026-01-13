import { useState } from "react";
import OffLogin from "./OffLogin";
import OffSign from "./OffSign";
import OnSign from "./OnSign";
import OffForget from "./OffForget";
const Login = ({onLoginSuccess}) =>{
    const [loginShow , setLoginShow]=useState('login');
    return(
        <>
        {loginShow === 'login' &&
        <div className="outer-border">
         <OffLogin  setLoginShow={setLoginShow} loginShow={loginShow} ></OffLogin> 
         <OffSign loginShow={loginShow} setLoginShow={setLoginShow} onLoginSuccess={onLoginSuccess} ></OffSign>     
        </div> }
         {loginShow === 'signup' && 
         <div className="outer-border-show">
        <OnSign setLoginShow={setLoginShow}></OnSign>   
        <OffLogin setLoginShow={setLoginShow} loginShow={loginShow} ></OffLogin> 
            
        </div>
        }
        {loginShow === 'forget' &&
        <div className="outer-border">
         <OffLogin setLoginShow={setLoginShow}  loginShow={loginShow} ></OffLogin> 
         <OffForget loginShow={loginShow} setLoginShow={setLoginShow}></OffForget>     
        </div> }

        </>
    )
}
export default Login;