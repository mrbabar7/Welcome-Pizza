import UserFeedbacks from "./UserFeedbacks";
import { PiHandWavingBold } from "react-icons/pi";
import ManageUserOrders from "./ManageUserOrders";
import ChangeMenue from "./ChangeMenue";
import { useState } from "react";
const AdminPanel=()=>{
    const [adminView,setAdminView]= useState('Order Management');
    return(
        <>
    <div className="position-relative overflow-hidden  m-md-3 text-center bg-body-tertiary">
    <div className="  mx-auto my-5">
      <h1 className="licolortwo fs-2 fw-bold">Welcome Admin <PiHandWavingBold/></h1>
      <h6 className="fw-bold  mb-3 licolorpara">Feel free to Manage Orders/ update, delete and change manue</h6>
      <div className="pizzabodytwo ">
    <div className="card-body">
  <button type="button" className="mybtnfour" onClick={()=>{setAdminView('Order Management')}}>Orders Management</button>
  </div>
  <div className="card-body">
  <button type="button" className="mybtnfour"  onClick={()=>{setAdminView('Change Menue')}}>Menue Updation</button>
  </div>
  <div className="card-body">
  <button type="button" className="mybtnfour"  onClick={()=>{setAdminView('feedbacks')}}>Feedbacks</button>
  </div>
  </div>
    </div>
    <div className="systemline"></div>
  </div>
  <div className='showmenue'>
    {adminView === 'Order Management' && <ManageUserOrders></ManageUserOrders>} 
    {adminView === 'Change Menue' && <ChangeMenue></ChangeMenue>}
    {adminView === 'feedbacks' && <UserFeedbacks></UserFeedbacks>}
  </div> 
        </>
    )
}
export default AdminPanel;