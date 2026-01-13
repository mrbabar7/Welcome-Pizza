import { useState } from "react";
import AdminPanel from "./AdminPanel";
import { IoChevronBackCircleOutline } from "react-icons/io5";
const PasswordModal=()=>{
  const [adminPass,setAdminPass]=useState('');
  const [siyapa,setSiyapa]=useState(false);
  const adminPassword = 'abkbabar555';
  const handleChange=(event)=>{
    setAdminPass(event.target.value);
}
  const checkAdminPass=()=>{
    if (adminPass === adminPassword){
      setSiyapa(true);
    }
    else{
      console.log('dafa hoo');
    }
  }
  const handleBackClick=()=>{
    setSiyapa(false);
    navigate('/about');
  }
    return(
        <>
               <div className="myorder">
        <div className="backtohome">
        <IoChevronBackCircleOutline onClick={handleBackClick}/>     
        <h2 className="fw-bolder licolortwo" style={{marginTop:'5px'}}>Admin Panel</h2>
        </div>   
        <div className="linediv">
        </div>
        </div>
      <div className="modal-header p-5 pb-4 border-bottom-0">
        <h1 className="fw-bold mb-0 fs-3">Hey Admin!</h1>
      </div>

      <div className="modal-body p-5 pt-0">
        
          <div className="form-floating mb-3 ">
   
          <div className="form-floating mb-3">
            <input type="password" className="form-control rounded-3" id="floatingPassword" placeholder="Password" onChange={handleChange}/>
            <label htmlFor="floatingPassword">Password</label>
          </div>
          <div>
          <button className="w-100 mb-2 btn btn-lg rounded-3 btn-primary" type="submit" onClick={checkAdminPass}>Click Here</button> 
          </div>
          
       </div>
       <hr className="my-4"/>
       <h2 className="fs-5 fw-bold mb-3">If you are a user please avoid!</h2> 
      </div>
      {siyapa && <AdminPanel></AdminPanel>}
        </>
    )
}
export default PasswordModal;