import { useContext, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MdEmail } from "react-icons/md";
import { ImCross } from "react-icons/im";
import { FaUser } from "react-icons/fa6";
import './CartModal.css';
import { MenueItems } from "../store/ContextProvider";
const Feedback=({setFeedback})=>{
  const API_BASE_URL= import.meta.env.VITE_API_BASE_URL;
  const {user} = useContext(MenueItems);
const [user_name,setUser_name]=useState(user.user_name);
const [email,setEmail]=useState(user.email);
const [description,setFeedbackDesc]=useState('');
const [message,setMessage] = useState(false);
const [messageSuccess,setMessageSuccess] = useState(false);
  const handleCartClose=()=>{
    setFeedback(false);
  }
  const handleSubmitClick = async () => {
    if (description.length === 0) {
      setMessage(true);
      return;
    }
    try {
      const res = await fetch(`${API_BASE_URL}/api/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_name, email, description })
      });
      const data = await res.json();
      setFeedbackDesc('');
      setMessageSuccess(true);
    } catch (err) {
      console.error(err);
    }
    setMessage(false);
    
  };

  useEffect(() => {
    setUser_name(user.user_name);
    setEmail(user.email);
  }, [user]);
  
    return(
        <>
       <AnimatePresence>
        <div className=" cartoverlay-feedback ">
        <motion.div
          className="modal-content rounded-4 shadow modal"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 100, damping: 12 }}
        > 
        <div className="btncolorcroos">
    <button type="button" className="  btncross-style" data-bs-dismiss="modal" aria-label="Close" onClick={handleCartClose}><ImCross /></button>
    </div>
      <div className="modal-body p-5 pt-0 ">
    <h6 className="fw-bold licolorpara bg-body-tertiary" style={{paddingTop:'20px',paddingBottom:'20px'}}>Submit Feedback</h6>
    <div className="signup-edit-two bg-body-tertiary">
      <h5 className="place-back fs-6" style={{paddingLeft:'5px'}}>Name</h5>
             <div className="iconuse-edit">
            <div className="iconusestyle">
            < FaUser/> 
            </div>
            <input className="input" type="text" value={user_name} onChange={(event)=>setUser_name(event.target.value)}/>
             </div>
            <h5 className="place fs-6" style={{paddingLeft:'5px'}}>Email</h5>
            <div className="iconuse-edit">
            <div className="iconusestyle">
            < MdEmail/>
            </div>
            <input className="input" type="text" value={email} onChange={(event)=>setEmail(event.target.value)}/>
            </div>
            <h5 className="place fs-6" style={{paddingLeft:'5px'}}>Description:</h5>
            <div className="iconuse-edit"> 
                <textarea name='feedback' id="feedback" style={{width:'100%',height:'100px'}}
                 className="form-control" onChange={(event)=>setFeedbackDesc(event.target.value)}></textarea>  
            </div>
            </div>
            {message && <h5 className="text-danger fw-bold">Feedback Shuld not be Empty!</h5>}
            {messageSuccess && <h5 className="licolorpara fw-bold">Submitted Successfully!</h5>}
    <div className="orderbtnflex" style={{marginTop:'50px',justifyContent:'end'}}>
  <button type="button" className="mybtnorder" onClick={handleSubmitClick}>Submit </button>
  </div>
  </div>  

    </motion.div>
  </div>
  </AnimatePresence>
        </>
    )
}
export default Feedback;