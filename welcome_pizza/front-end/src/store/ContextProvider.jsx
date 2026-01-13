import { createContext } from "react";
import { useState,useEffect } from "react";
import axios from "axios";
export const MenueItems = createContext({
  
    dailyMenue : [],
    valueMenue :[],
    premiumMenue:[],
    grandBoxMenue :[],
    boxMenue: [],
    coupleMenue: [],
    familyMenue:[],
    drinks: [],
    chickenCorner:[],
    breadFries:[],
    myOrderItemsShow:[],
    adminOrders : [],
    user:[],
    favorites:[],
    addPizzaItem:()=>{},
    addMyOrderItems : ()=>{},
    addAdminOrders : ()=>{},
    loginUser:()=>{},
    logoutUser:()=>{},
    toggleFavorite: () => {},
    setFavorites: () => {},
    fetchFavorites: () => {},
    deleteOrder :()=>{},
    handleUpdateProfile :()=>{}
});
const MenueItemsProvider =({children})=>{
  const API_BASE_URL= import.meta.env.VITE_API_BASE_URL;
    const [user, setUser] = useState(null); 
    const [premiumMenue,setPremiumMenue] = useState([]);
    const [dailyMenue,setMyMenue] = useState([]);
    const [valueMenue,setValueMenue] = useState([]);
    const [grandBoxMenue,setGrandBoxMenue] = useState([]);
    const [boxMenue,setBoxMenue] = useState([]);
    const [coupleMenue,setCoupleMenue] = useState([]);
    const [familyMenue,setFamilyMenue] = useState([]);
    const [drinks, setDrinks] = useState([]);
    const [chickenCorner, setChickenCorner] = useState([]);
    const [breadFries, setBreadFries] = useState([]);
    const [myOrderItemsShow,setOrderItemsShow] = useState([]);
    const [adminOrders,setAdminOrders] = useState([]);
    const [favorites, setFavorites] = useState([]);
    useEffect(() => {
      const savedUser = localStorage.getItem("user");
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    }, []);
  
    const loginUser = (userData) => {
      setUser(userData); 
      localStorage.setItem("user", JSON.stringify(userData)); 
    };
  
    const logoutUser = () => {
      setUser(null);
      localStorage.removeItem("user");
    };

  const addPizzaItem = async (name, price, description, image_url, dealType) => {
    try {
      await fetch(`${API_BASE_URL}/api/add-pizza`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, price, description, image_url, deal_type: dealType })
      });
  
      // fetchDealsByType(dealType); 
    } catch (err) {
      console.error("Error adding pizza:", err);
    }
  };

  const fetchDealsByType = async (dealType) => {
    console.log(`${API_BASE_URL}/api/pizzas/${dealType}`);
    try {
      const res = await fetch(`${API_BASE_URL}/api/pizzas/${dealType}`);
      const data = await res.json();
      console.log(data);
      if (dealType === "daily") setMyMenue(data);
      if (dealType === "value") setValueMenue(data);
      if (dealType === "premium") setPremiumMenue(data);
      if (dealType === "grandbox") setGrandBoxMenue(data);
      if (dealType === "mybox") setBoxMenue(data);
      if (dealType === "couple") setCoupleMenue(data);
      if (dealType === "family") setFamilyMenue(data);
      if (dealType === "drink") setDrinks(data);
      if (dealType === "chicken") setChickenCorner(data);
      if (dealType === "bread") setBreadFries(data);
    } catch (error) {
      console.error("Error fetching deals:", error);
    }
  };
  useEffect(() => {
    fetchDealsByType("daily");
    fetchDealsByType("value");
    fetchDealsByType("premium");
    fetchDealsByType("grandbox");
    fetchDealsByType("mybox");
    fetchDealsByType("couple");
    fetchDealsByType("family");
    fetchDealsByType("drink");
    fetchDealsByType("chicken");
    fetchDealsByType("bread");
  }, []);
 const addMyOrderItems = async () => { 
    try {
      const response = await axios.get(`${API_BASE_URL}/api/orders/${user.id}`);
      const orders = response.data;
      setOrderItemsShow(orders);
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    }
  };
  useEffect(() => {
    if (user) addMyOrderItems();
  }, [user]);

  const addAdminOrders = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/admin/orders`);
      setAdminOrders(response.data);
    } catch (error) {
      console.error('Failed to fetch admin orders:', error);
    }
  };
  useEffect(() => {
    addAdminOrders();
  }, []);  
  const updateOrder = async (order_id, updates) => {
    try {
      await axios.put(`${API_BASE_URL}/api/admin/orders/${order_id}`, updates);
      addAdminOrders(); // Refresh orders
      addMyOrderItems();
    } catch (error) {
      console.error('Failed to update order:', error);
    }
  };
  const deleteOrder = async (orderId) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/api/orders/${orderId}`);
      alert(response.data.message);
      // Refetch or filter deleted order from local state
      setAdminOrders(prev => prev.filter(order => order.order_id !== orderId));
      addMyOrderItems();
    } catch (error) {
      console.error('Failed to delete order:', error);
      alert('Failed to delete order');
    }
  };
  const handleUpdateProfile = async (user_name,contact) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/api/edit-profile/${user.id}`, {
        user_name,
        contact
      });
      alert(response.data.message);
      const updatedUser = {
        ...user,
        user_name,
        contact
      };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    }
  };
const fetchFavorites = async () => {
  try {
    const res = await axios.get(`${API_BASE_URL}/api/favorites/${user.id}`);
    setFavorites(res.data);
  } catch (error) {
    console.error("Error fetching favorites:", error);
  }
};
useEffect(() => {
  if (user?.id) {
    fetchFavorites();
  }
}, [user]);   

    //  TOGGLE FAVORITE (Add or Remove)
    const toggleFavorite = async (pizzaId) => {
      try {
        const res = await axios.post(`${API_BASE_URL}/api/favorites/toggle`, {
          userId: user.id,
          pizzaId
        });
        setFavorites(res.data); // Return updated list from backend
      } catch (error) {
        console.error("Error toggling favorite:", error);
      }
    };

    return <MenueItems.Provider value={{user, loginUser, logoutUser,addPizzaItem,dailyMenue ,valueMenue,premiumMenue,myOrderItemsShow,
    adminOrders,addAdminOrders,updateOrder,addMyOrderItems,favorites,toggleFavorite,fetchFavorites, deleteOrder ,handleUpdateProfile,
    setFavorites,grandBoxMenue,boxMenue,coupleMenue,familyMenue,drinks,chickenCorner,breadFries
    }}>
        {children}
    </MenueItems.Provider>
}
export default MenueItemsProvider;