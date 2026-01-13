import { useContext, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ImCross } from "react-icons/im";
import { FaUser } from "react-icons/fa6";
import { IoMdContact } from "react-icons/io";
import './CartModal.css';
import { MenueItems } from "../store/ContextProvider";
const EditCart=({setEditCart})=>{
  const {handleUpdateProfile,user} = useContext(MenueItems);
const [user_name,setUser_name]=useState(user.user_name);
const [contact,setContact]=useState(user.contact);
  const handleCartClose=()=>{
    setEditCart(false);
  }
  const handleChangeClick =()=>{
    console.log(user_name,contact);
    handleUpdateProfile(user_name,contact);
  }
  useEffect(() => {
    setUser_name(user.user_name);
    setContact(user.contact);
  }, [user]);
  
    return(
        <>
       <AnimatePresence>
        <div className=" cartoverlayedit ">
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
    <h6 className="fw-bolder licolorpara bg-body-tertiary" style={{paddingTop:'15px'}}> Edit Profile</h6>
    <div className="signup-edit bg-body-tertiary">
      <h5 className="place fs-6" style={{paddingLeft:'5px'}}>Name</h5>
             <div className="iconuse-edit">
            <div className="iconusestyle">
            < FaUser/> 
            </div>
            <input className="input" type="text" value={user_name} onChange={(event)=>setUser_name(event.target.value)}/>
             </div>
            <h5 className="place fs-6" style={{paddingLeft:'5px'}}>Number</h5>
            <div className="iconuse-edit">
            <div className="iconusestyle">
            < IoMdContact/>
            </div>
            <input className="input" type="text" value={contact} onChange={(event)=>setContact(event.target.value)}/>
            </div>
            <div>   
            </div>
            </div>
      
    <div className="orderbtnflex" style={{marginTop:'30px',justifyContent:'end'}}>
  <button type="button" className="mybtnorder" onClick={handleChangeClick}>Save Changes </button>
  </div>
  </div>  

    </motion.div>
  </div>
  </AnimatePresence>
        </>
    )
}
export default EditCart;