import { RiBlazeFill } from "react-icons/ri";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaUser } from "react-icons/fa6";
import { useState } from "react";
import { MdEmail } from "react-icons/md";
const OffForget =(setLoginShow)=>{
  const API_BASE_URL= import.meta.env.VITE_API_BASE_URL;
    const [user_name,setUser_name]=useState('');
    const [email_address,setEmail_address]=useState('');
    const [password,setPassword]=useState('');
    const [loginMessage,setLoginMessage] = useState(false);
    const [fieldMessage,setFieldMessage] = useState(false);
    const [SuccessMessage,setSuccessMessage] = useState(false);
    const [loading,setLoading] = useState(false);
      const handleNewPassword = async () => {
        if(user_name.length === 0 || email_address.length === 0 || password.length === 0){
            setFieldMessage(true);
            setLoginMessage(false);
          }
         else {
          setFieldMessage(false);
          const res = await fetch(`${API_BASE_URL}/api/newpassword`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              user_name,
              email_address,
              password,
            }),
          });
      
          const data = await res.json();
          if (res.ok) { 
            setLoginMessage(false);
            setSuccessMessage(true);
            setTimeout(() => setLoginShow('login'), 3000); 
          } else {
            setLoginMessage(true);
          }
        }
      };
      
      
    return(
        <>
         <div className="signup ">
            <h1 className="welcometo"><RiBlazeFill/></h1>
            <h1 className="welcomeback">Forgot Password!</h1>
            {loginMessage && <h5 className="text-danger">User Not Found!</h5>}
            {fieldMessage && <h5 className="text-danger">All Fields are Required!</h5>}
            {SuccessMessage && <h5 className="text-green">Your Password is Changed!</h5>}
            <h5 className="place fs-6">Email Address</h5>
        <div className="iconuse">
          <div className="iconusestyle"><MdEmail /></div>
          <input
            className="input"
            type="text"
            value={email_address}
            onChange={(e) => setEmail_address(e.target.value)}
          />
        </div>
            <h5 className="place fs-6">User Name</h5>
            <div className="iconuse">
            <div className="iconusestyle">
            < FaUser/>
            </div>
            <input className="input" type="text" value={user_name} onChange={(event)=>setUser_name(event.target.value)}/>
            </div>
            <h5 className="place fs-6">New Password</h5>
            <div className="iconuse">
            <div className="iconusestyle">
            <RiLockPasswordFill/>
            </div>
            <input className="input" type="password" value={password} onChange={(event)=>setPassword(event.target.value)}/>
            </div>
            <button type="button" className=" mybtn" onClick={handleNewPassword}>Change Password
              {loading && <span className="spinner-border spinner-border-sm" aria-hidden="true" style={{marginLeft:'10px'}}></span>}
            </button>
            </div>
                    
        </>
    )
}
export default OffForget;