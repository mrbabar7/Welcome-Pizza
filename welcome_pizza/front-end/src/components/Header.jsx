import { RiBlazeFill } from "react-icons/ri";
import { MdOutlineAccountCircle } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { MdLocalGroceryStore } from "react-icons/md";
const Header=()=>{
  const navigate = useNavigate();
    return(
        
        <header className=" flex-wrap  headerclass ">
        <div className="d-flex flex-wrap  justify-content-center justify-content-md-between topview">
      <div className=" mb-sm-0  mb-md-0 rizball">
      <h2 className="welcomescreen"><RiBlazeFill/></h2>
      <h2 className="welcomemy animate-name">WELCOME PIZZA</h2>
      </div>
          <ul className="nav col-12 col-md-auto justify-content-center  mb-md-0 ullist">
        <li className="  licolorli " ><Link to="/" className="licolor" >Home</Link></li>
        <li className="  licolorli" ><Link to="/features" className="licolor" >Features</Link></li>
        <li className="  licolorli" ><Link to="/about" className= "licolor">About</Link></li>
      </ul>

      <div className="col-md-2 text-center mybtntwo">
        <div className="accountmarg" > 
        <MdLocalGroceryStore onClick={()=>{navigate('/myorder')}}/>
        <h5 className="fs-6">My Orders</h5>
        </div>
        <div className="accountmarg"> 
        <MdOutlineAccountCircle onClick={()=>{navigate('/myaccount')}}/>
        <h5 className="fs-6">My Account</h5>
        </div>
        
      </div>
      </div>
    </header>
    )
}
export default Header;