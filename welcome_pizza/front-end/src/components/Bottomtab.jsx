
import { MdOutlineAccountCircle } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { MdLocalGroceryStore } from "react-icons/md";
const BootomTab=()=>{
  const navigate = useNavigate();
    return(
        
      <div className="col-md-2 text-center mybtntwotab">
        <div > 
        <MdLocalGroceryStore onClick={()=>{navigate('/myorder')}}/>
        <h6 style={{fontSize:'14px'}}>My Orders</h6>
        </div>
        <div> 
        <MdOutlineAccountCircle onClick={()=>{navigate('/myaccount')}}/>
        <h6 style={{fontSize:'14px'}}>My Account</h6>
        </div>  
      </div>
    )
}
export default BootomTab;