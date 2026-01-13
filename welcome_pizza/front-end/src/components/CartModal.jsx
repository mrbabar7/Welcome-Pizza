
import { useContext,useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { IoIosAddCircleOutline } from "react-icons/io";
import { FiMinusCircle } from "react-icons/fi";
import { ImCross } from "react-icons/im";
import './CartModal.css';
import { FaUser } from "react-icons/fa6";
import { IoMdHome } from "react-icons/io";
import { RiCashFill } from "react-icons/ri";
import { MenueItems } from "../store/ContextProvider";

const CartModal = ({ setCartModal, selectedPizza, setSelectedPizza }) => {
  const API_BASE_URL= import.meta.env.VITE_API_BASE_URL;
  const navigate = useNavigate();
  const { user,addMyOrderItems,addAdminOrders } = useContext(MenueItems);
  const fullDate = new Date().toISOString(); // gives "2025-05-02T13:49:02.043Z"
  const [cartNumber, setCartNumber] = useState(1);
  const [currentPrice, setCurrentPrice] = useState(selectedPizza.price);
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [addMessage,setAddMessage] = useState(false);
  const handleCartClose = () => {
    setCartModal(false);
    setSelectedPizza(null);
  };

  const handleMinus = () => {
    if (cartNumber > 1) {
      setCartNumber(cartNumber - 1);
      setCurrentPrice(selectedPizza.price * (cartNumber - 1));
    }
  };

  const handlePlus = () => {
    setCartNumber(cartNumber + 1);
    setCurrentPrice(selectedPizza.price * (cartNumber + 1));
  };

  const handleAddressChange = (event) => {
    setAddress(event.target.value);
  };
  const handleOrderClicked = async () => {
    if(address.length === 0){
      setAddMessage(true);
    }
    else{
    try {
      const orderData = {
        user_id: user.id,
        pizza_id: selectedPizza.id,
        quantity: cartNumber,
        address: address,
        total_price: currentPrice,
        order_date : fullDate,
        contact : user.contact
      };
      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });
  
      const data = await response.json();
  
      if (response.ok) {

        setCartModal(false);
        addMyOrderItems();
        navigate('/myorder');
        addAdminOrders();
      } else {
        alert(data.error || 'Failed to place order');
      }
    } catch (error) {
      console.error('Order error:', error);
      alert('Something went wrong while placing the order.');
    }
  }
  };
  
  return (
    <AnimatePresence>
      <div className="cartoverlay">
        <motion.div
          className="modal-content rounded-4 shadow modal"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 100, damping: 12 }}
        >
          <button type="button" className="btncolorcroos-order" onClick={handleCartClose}>
            <ImCross />
          </button>

          <div className="cardimgset-modal pb-4">
            <img src={selectedPizza.image_url} style={{ height: '100%', objectFit: 'cover' }} className="card-img-top" alt="Pizza" />
          </div>

          <div className="modal-body p-5 pt-0">
            <div className="form-floating mb-3">
              <div className="pizzabodycart">
                <div className="descstyle pizzabody-modal">
                  <h6 style={{ color: 'green' }}>{selectedPizza.description}</h6>
                </div>
                <div className="signup-modal bg-body-tertiary">
                  <div className="iconuse-modal">
                    <div className="iconusestyle"><FaUser /></div>
                    <h6 className="cheze-modal">{user.user_name}</h6>
                  </div>
                  <div className="iconuse-modal">
                    <div className="iconusestyle"><RiCashFill /></div>
                    <h6 className="cheze-modal">Cash On Delivery</h6>
                  </div>
                  <div className="iconuse-modal">
                    <div className="iconusestyle"><IoMdHome /></div>
                    <input
                      className="input"
                      type="text"
                      placeholder="Delivery Address"
                      value={address}
                      onChange={handleAddressChange}
                    />
                  </div>
                </div>
                {addMessage && 
                <p style={{color:'red', paddingLeft:'20px'}}>Delivery Address Is Required</p>}
                <hr className="my-4" />
                <div className="card-body orderbtnflex">
                  <div className="orderpizzasflex">
                    <FiMinusCircle onClick={handleMinus} />
                    <h1 style={{ color: '#000039' }}>{cartNumber}</h1>
                    <IoIosAddCircleOutline onClick={handlePlus} />
                  </div>
                  <button
                    type="button"
                    className="mybtnorder"
                    onClick={handleOrderClicked}
                    disabled={loading}
                  >
                    {loading ? 'Placing Order...' : `Order Now Rs. ${parseInt(currentPrice)}`}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CartModal;
