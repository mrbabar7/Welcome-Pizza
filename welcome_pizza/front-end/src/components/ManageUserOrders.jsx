import { useContext, useState } from "react"; 
import { MenueItems } from "../store/ContextProvider";
import { IoMdContact } from "react-icons/io";
import { IoMdHome } from "react-icons/io";
import { MdDelete } from "react-icons/md";
const ManageUserOrders = () => {
  const { adminOrders, updateOrder , deleteOrder } = useContext(MenueItems);
  const [minsMap, setMinsMap] = useState({});
  const [buttonStates, setButtonStates] = useState({});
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
  const getOrderId = (order) => order.id || order.order_id || order._id;

  const handleChange = (orderId, key, value) => {
    setButtonStates(prev => ({
      ...prev,
      [orderId]: {
        ...prev[orderId],
        [key]: value
      }
    }));
  };

  const handleMinChange = (orderId, value) => {
    setMinsMap(prev => ({ ...prev, [orderId]: value }));
    if (value >= 1) {
      handleChange(orderId, 'btnDisable', false);
    }
  };

  const handleAcceptClick = async (order) => {
    const id = getOrderId(order);
    handleChange(id, 'requestButtons', false);
    handleChange(id, 'orderButtons', true);
    await updateOrder(id, {
      request_status: 'Accepted',
      order_status: 'Pending'
    });
  };

  const handleRejectClick = async (order) => {
    const id = getOrderId(order);
    handleChange(id, 'requestButtons', false);
    handleChange(id, 'orderButtons', false);
    await updateOrder(id, {
      request_status: 'Rejected',
      order_status: 'Rejected'
    });
  };

  const handleOrderAcceptClick = async (order) => {
    const id = getOrderId(order);
    handleChange(id, 'orderOneButtons', false);
    handleChange(id, 'orderTwoButtons', true);
    await updateOrder(id, {
      request_status: order.request_status,
      order_status: 'Accepted'
    });
  };

  const handleOrderRejectClick = async (order) => {
    const id = getOrderId(order);
    handleChange(id, 'orderButtons', false);
    await updateOrder(id, {
      request_status: order.request_status,
      order_status: 'Rejected'
    });
  };
  const handleOnTheWayClick = async (order) => {
    const id = getOrderId(order);
    const estimatedMins = minsMap[id]; // ✅ Get specific mins for this order
  
    handleChange(id, 'OnWay', false);
  
    await updateOrder(id, {
      request_status: order.request_status,
      order_status: 'OnWay',
      estimated_mins: estimatedMins // ✅ Pass just the value
    });
  };

  const handleOrderCompleteClick = async (order) => {
    const id = getOrderId(order);
    handleChange(id, 'Completed', false);
    await updateOrder(id, {
      request_status: order.request_status,
      order_status: 'Completed'
    });
  };

  return (
    <div className="mymenuCol">
       {adminOrders.length === 0 && 
         <h2 className="fw-bold licolortwo" style={{display:'flex',justifyContent:'center',paddingTop:'5%'}}>User Orders is Empty!</h2>}
      {adminOrders.map((order) => {
        const id = getOrderId(order);
        const state = buttonStates[id] || {};
        const mins = minsMap[id] || "";

        return (
          <div className="myorderpresentation card d-flex flex-column flex-wrap gap-8 " key={id} 
          style={{ width: "auto", height: "auto", borderRadius: "10px" }}>
            <div className="myorderpresentation" style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }}>
  <span className="position-absolute top-0 start-100 translate-middle p-2 ">
    <button style={{backgroundColor:'transparent',border:'none'}} onClick={()=>deleteOrder(order.order_id)}><MdDelete className="text-danger welcomeuser"/></button>
  </span>

              <img src={order.image_url} className="card-img-top img-new-style" style={{ width: '130px', borderRadius: '10px' }} alt="..." />
              <div className="cardmarg-name">
                <h3 className="chezetwo">{order.itemName} ({order.quantity}x)</h3>
                <h3 className="cheze">Rs. {parseInt(order.total_price)}</h3>
              </div>
              <div className="cardmargtwo">
                <h3 className="chezetwo">Payment Method</h3>
                <h3 className="cheze">Cash On Delivery</h3>
              </div>
              <div className="cardmargtwo">
                <h3 className="chezetwo">Customer Request</h3>
                <div>
{(state.requestButtons === undefined && order.request_status === "Pending") || state.requestButtons === true ? (
  <div className="cardmargrequest">
    <button type="button" className="mybtnfouraccept" onClick={() => handleAcceptClick(order)}>Accept</button>
    <button type="button" className="mybtnfouraccept" onClick={() => handleRejectClick(order)}>Reject</button>
  </div>
) : (
  <h3 style={{ color: 'orange' }} className="cheze">{order.request_status}</h3>
)}

                </div>
              </div>
              <div className="cardmargtwo">
                <h3 className="chezetwo">Customer Order</h3>
                <div className="cardmargrequest">
                  {/* ORDER STATUS SECTION */}
{order.request_status === 'Accepted' ? (
  order.order_status === 'Pending' ? (
    <div className="cardmargrequest">
      <button type="button" className="mybtnfouraccept" onClick={() => handleOrderAcceptClick(order)}>Accept</button>
      <button type="button" className="mybtnfouraccept" onClick={() => handleOrderRejectClick(order)}>Reject</button>
    </div>
  ) : order.order_status === 'Accepted' ? (
    <div className="cardmargrequest">
      <button
        type="button"
        className="mybtnfouraccept"
        disabled={mins < 1}
        onClick={() => handleOnTheWayClick(order)}
      >
        On-Way
      </button>
      <input
        type="text"
        className="inputsearchcarttwo"
        onChange={(e) => handleMinChange(id, e.target.value)}
        value={mins}
        placeholder="Mins"
      />
    </div>
  ) : order.order_status === 'OnWay' ? (
    <button type="button" className="mybtnfouraccept" onClick={() => handleOrderCompleteClick(order)}>Completed</button>
  ) : (
    <h3 style={{ color: 'green' }} className="cheze">{order.order_status}</h3>
  )
) : (
  <h3 style={{ color: 'orange' }} className="cheze">Pending</h3>
)}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', padding: '0px 15px', alignItems: 'center' }}>
              <div >
                <h6 className="borderneechey" >{order.userName}</h6>
              </div>
              <div >
                <h6 className="borderneechey" ><IoMdContact className="text-danger welcomeuser"/> {order.contact}</h6>
              </div>
              <div style={{display:'flex',justifyContent:'center'}}>
              <IoMdHome className="text-danger welcomeuser"/>
              <h6 className="borderneechey">{order.address}</h6>
              </div>
              <div>
                <h6 className="borderneechey">{formatDateTime(order.order_date)}</h6>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default ManageUserOrders;
