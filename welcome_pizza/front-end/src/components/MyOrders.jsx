import { useContext,useState } from "react";
import { IoChevronBackCircleOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { MenueItems } from "../store/ContextProvider";
import { FaRegSmile } from "react-icons/fa";
import { MdDirectionsBike } from "react-icons/md";
import { FaHandshake } from "react-icons/fa";
const MyOrders =()=>{
  const navigate = useNavigate();
  const {myOrderItemsShow}= useContext(MenueItems);
  const formatDateTime = (isoString) => {
    const date = new Date(isoString);
    const options = {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    };
    const formatted = date.toLocaleString('en-US', options);
    const [datePart, timePart] = formatted.split(', ');
    return `${datePart.replace(' ', '-')}, ${timePart}`;
  };
    return(
        <>
        <div className="myorder">
        <div className="backtohome">
        <IoChevronBackCircleOutline onClick={()=>{navigate('/')}}/>     
        <h2 className="fw-bold licolortwo " style={{marginTop:'5px'}}>My Orders</h2>
        </div>   
        <div className="linediv">
        </div>
        {myOrderItemsShow.length === 0 && 
         <h2 className="fw-bold licolortwo" style={{display:'flex',justifyContent:'center',paddingTop:'5%'}}>You have no Orders!</h2>}
        <div className="mymenuCol">      
          {myOrderItemsShow.map(myOrders=>
            <div  className="myorderpresentation card" key={myOrders.id} style={{borderRadius:'10px',display:'flex',flexDirection:'column',flexWrap:'wrap'}}>
           <div className="myorderpresentation " style={{display:'flex',flexDirection:'row',flexWrap:'wrap',justifyContent:'center'}}>  
        <img src={myOrders.image_url} className="cardImgClassOrder"  alt="..."/>
  <div className=" cardmarg-name">
    <h3 className="chezetwo" >{myOrders.itemName} ({myOrders.quantity}x)</h3>
    <h3 className="cheze">Rs. {parseInt(myOrders.total_price)}</h3>
  </div>
  <div className=" cardmargtwo">
   <h3 className="chezetwo" >Payment Method</h3>
   <h3 className="cheze">Cash On Delivery</h3>
 </div>
  <div className=" cardmargtwo">
    <h3 className="chezetwo" >Request Status</h3>
    <h3 className="cheze">{myOrders.request_status}</h3>
  </div>
  <div className="cardmargtwo">
    <h3 className="chezetwo" >Order Status</h3>
    {myOrders.request_status === 'Rejected' ? <h3 className="cheze">Rejected</h3> : <h3 className="cheze">{myOrders.order_status}</h3>}
  </div>
  <div className="cardmargthree">
  {myOrders.request_status === 'Rejected' ? <h4 className="cheze" style={{color:'white'}}>Rejected</h4> :
    <div>
    {myOrders.order_status === 'Pending' && <h6 style={{color:'white'}}>Please Wait</h6>}
     {myOrders.order_status === 'Rejected'&& <h6 style={{color:'white'}}>Rejected</h6> }
   {myOrders.order_status === 'Completed'&& <h6 style={{color:'white'}}>Thanks <FaRegSmile/></h6> }
   {myOrders.order_status === 'Accepted'&& <h6 style={{color:'white' , fontSize:'35px'}}><FaHandshake/></h6> }
   {myOrders.order_status === 'OnWay'&& <h6 style={{color:'white' , fontSize:'35px'}}><MdDirectionsBike/></h6> }
   </div>}
</div>
</div>
<div style={{display:'flex',flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',padding:'0px 20px',alignItems:'center'}}>
<div>
 <h6 className="borderneechey">Address:  {myOrders.address}</h6>
</div>
{myOrders.order_status === 'OnWay'&&
<div>
 <h6 className="borderneechey" style={{color:'#b20238'}}>You will recieve your order in: {myOrders.estimated_mins} Mins</h6>
</div>}
<div >
<h6 className="borderneechey">Date: {formatDateTime(myOrders.order_date)}</h6>
</div>
</div>
  </div>
)}

        </div>
        </div>
        </>
    )
}
export default MyOrders;
