
import { MenueItems } from '../store/ContextProvider.jsx';
import { useContext, useState,useEffect } from 'react';
import CartModal from './CartModal.jsx';
import { MdOutlineAccountCircle } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import EditCart from './Editcart.jsx';
import { FaHeart } from "react-icons/fa6";
import { MdLocalGroceryStore } from "react-icons/md";
import './CartModal.css';
const AccountCart=()=>{
  const {user,favorites,fetchFavorites} = useContext(MenueItems);
      const [editCart,setEditCart] = useState(false);
      const [cartModal,setCartModal]=useState(false);
      const [selectedPizza, setSelectedPizza] = useState(null);
      const [loading,setLoading] = useState(false);
     const handleCartModal =(pizza)=>{
      setCartModal(true);
      setSelectedPizza(pizza);
    
     }
     const handleLogout = () => {
      setLoading(true);
      setTimeout(()=>{
         localStorage.removeItem('user');
         window.location.reload(); // force reset to login
         setLoading(false);
      },2000)
    };
    useEffect(() => {
      if (user?.id) {
        fetchFavorites();
      }
    }, [user]);
    return(
      <>
      <div className="position-relative overflow-hidden p-3  m-md-2 text-center bg-body-tertiary">  
         <div className=" editcss">
          <div className="display-7 licolortwo fw-bold" style={{cursor:'pointer'}}>
          <MdEdit onClick={()=>setEditCart(true)}/>
          </div> 
          {!loading && <button type="button" className="mybtnfouraccept" onClick={handleLogout}>SignOut</button> } 
          {loading && <div className="spinner-border text-success" role="status">
         <span className="visually-hidden">Loading...</span>
         </div>  }  
      </div>
    <div className="  mx-auto my-3">
    <div className="accountDisplay" > 
      <div className="licolortwo fw-bold fs-1 accountDisplay">
      <MdOutlineAccountCircle/>
      </div>  
        <h3 className="licolortwo display-5 fs-2 fw-bold "> {user.user_name}  </h3>
        </div>
      <div className="pizzabodytwo " style={{marginTop:'20px'}}>
      <div className="card-body">
  <h6 className="fw-bold  mb-3 licolorpara">E-mail: {user.email}</h6>
  </div>
    <div className="card-body">
    <h6 className="fw-bold  mb-3 licolorpara ">Contact: {user.contact}</h6>
  </div>

  </div>
    </div>
    <div className="systemline"></div>
    {editCart && <EditCart setEditCart={setEditCart}></EditCart>}
  </div>
  <div style={{padding:'15px'}}>
         <h2 className="fw-bold licolortwo premium" style={{marginTop:'10px',marginLeft:'20px'}}>Favourites</h2>
         {favorites.length === 0 && 
         <h2 className="fw-bold licolortwo" style={{display:'flex',justifyContent:'center',paddingTop:'5%'}}>You have no Favourites!</h2>}
         <div className="mymenu">
         {favorites.map (myMen=>
          
          <div className="card card-style-query" key={myMen.id}>
          <div className='cardimgset'>
          <img src={myMen.image_url} style={{height:'100%',objectFit:'cover'}} className="card-img-top" alt="..."/>
            </div> 
      
<div className="card-body cardmarg">
  <h3 className="cheze">{myMen.name}</h3>
  < FaHeart className='text-danger'/>
</div>
  <div className="modal-content pizzabody">
  <p> {myMen.description}</p>
  </div>
         <div className="card-setting">
  <p>Rs. {parseInt(myMen.price)}</p>
  <div className="card-body">
<button type="button" className="mybtnfour" onClick={()=>handleCartModal(myMen)}><MdLocalGroceryStore/> Add To Order</button>
</div>
  </div>
{cartModal && selectedPizza && <CartModal setCartModal={setCartModal} selectedPizza={selectedPizza} setSelectedPizza={setSelectedPizza}></CartModal>} 
</div>
 )} 
         </div>
         </div>
     </>
    )
}
export default AccountCart;