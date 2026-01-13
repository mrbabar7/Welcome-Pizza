import { MenueItems } from '../store/ContextProvider.jsx';
import CartModal from './CartModal.jsx';
import { useContext, useState,useEffect } from 'react';
import { FaRegHeart } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa6";
import { MdLocalGroceryStore } from "react-icons/md";
import AOS from 'aos';
import './CartModal.css';
const FamilyOffers=()=>{
    
  const {familyMenue,favorites, toggleFavorite} = useContext(MenueItems);
  const [cartModal,setCartModal]=useState(false);
  const [selectedPizza, setSelectedPizza] = useState(null);

 const handleCartModal =(pizza)=>{
  setCartModal(true);
  setSelectedPizza(pizza);
 }
 useEffect(() => {
  AOS.init({
    duration: 1000, // animation duration
    once: true,     // whether animation should happen only once
  });
}, []);
 const isFavorite = (pizzaId) => {
  return favorites.some(fav => fav.pizza_id === pizzaId);
};
    return(
        <>
       
        <h2 className="fw-bold licolortwo premium">FAMILY OFFERS</h2>
        <div className="linediv">
        </div>
        {familyMenue.length === 0 && 
         <h2 className="fw-bold licolortwo" style={{display:'flex',justifyContent:'center',paddingTop:'5%'}}>Not Available!</h2>}
        <div className="mymenu">
          {familyMenue.map(myMen=>
          
            <div className="card card-style-query" key={myMen.id}
            data-aos="flip-right" data-aos-delay={`${(myMen.id)*150}`}>
            <div className='cardimgset'>
            <img src={myMen.image_url} style={{height:'100%',objectFit:'cover'}} className="card-img-top" alt="..."/>
              </div> 
        
  <div className="card-body cardmarg">
    <h3 className="cheze">{myMen.name}</h3>
    {isFavorite(myMen.id) ? (
                <FaHeart onClick={() => toggleFavorite(myMen.id)} className='text-danger'/>
              ) 
            : (
                <FaRegHeart onClick={() => toggleFavorite(myMen.id)} className='text-danger'/>
              )}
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
  </div>  
   )} 
        </div>
        {cartModal && selectedPizza && <CartModal setCartModal={setCartModal}
 selectedPizza={selectedPizza} setSelectedPizza={setSelectedPizza}></CartModal>} 
        </>
    )
}
export default FamilyOffers;