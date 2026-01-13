import { RiBlazeFill } from "react-icons/ri";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaUser } from "react-icons/fa6";
import { useContext, useState } from "react";
import { MenueItems } from "../store/ContextProvider";
const OffSign =({onLoginSuccess,setLoginShow})=>{
  const API_BASE_URL= import.meta.env.VITE_API_BASE_URL;
    const {loginUser} = useContext(MenueItems);
    const [user_name,setUser_name]=useState('');
    const [password,setPassword]=useState('');
    const [loginMessage,setLoginMessage] = useState(false);
    const [fieldMessage,setFieldMessage] = useState(false);
    const [loading,setLoading] = useState(false);
    const handleLogin = async () => {
      if(user_name.length === 0 || password.length === 0){
        setFieldMessage(true);
      }
      else{
        setFieldMessage(false);
        const res = await fetch(`${API_BASE_URL}/api/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ user_name, password })
        });
      
        const data = await res.json();
        if (res.ok) {
          setLoading(true);
          setLoginMessage(false);
          setTimeout(()=>{
            onLoginSuccess(data.user);
            console.log(data.user);
            loginUser({
              id: data.user.id,
              user_name: data.user.user_name,
              contact: data.user.contact,
              email: data.user.email,
            });
            setLoading(false);
          },2000)

        } else {
          setLoginMessage(true);
        }
      }
      };
      
    return(
        <>
         <div className="signup ">
            <h1 className="welcometo"><RiBlazeFill/></h1>
            <h1 className="welcomeback">Welcome Back!</h1>
            {loginMessage && <h5 className="text-danger">User Not Found!</h5>}
            {fieldMessage && <h5 className="text-danger">All Fields are Required!</h5>}
            <h5 className="place fs-6">Username</h5>
            <div className="iconuse">
            <div className="iconusestyle">
            < FaUser/>
            </div>
            <input className="input" type="text" value={user_name} onChange={(event)=>setUser_name(event.target.value)}/>
            </div>
            <h5 className="place fs-6">Password</h5>
            <div className="iconuse">
            <div className="iconusestyle">
            <RiLockPasswordFill/>
            </div>
            <input className="input" type="password" value={password} onChange={(event)=>setPassword(event.target.value)}/>
            </div>
            <button style={{ border:'none' , marginLeft:'100px' ,marginTop:'5px',fontSize:'13px', backgroundColor:'#E2DFD2'}} onClick={()=>setLoginShow('forget')}>Forgot password!</button>
            <button type="button" className=" mybtn" onClick={handleLogin}>Login
              {loading && <span className="spinner-border spinner-border-sm" aria-hidden="true" style={{marginLeft:'10px'}}></span>}
            </button>
            </div>
                    
        </>
    )
}
export default OffSign;