import { useState, useEffect } from "react";
import { IoMdContact } from "react-icons/io";
import { MdEmail, MdDelete } from "react-icons/md";
import axios from "axios";
const UserFeedbacks = () => {
  const API_BASE_URL= import.meta.env.VITE_API_BASE_URL;
  const [feedbacks, setFeedbacks] = useState([]);
  useEffect(() => {
    fetchFeedbacks();
  }, []);
  const fetchFeedbacks = () => {
    fetch(`${API_BASE_URL}/api/feedbacks`)
      .then(res => res.json())
      .then(data => {
        setFeedbacks(data);
      })
      .catch(err => console.error("Error:", err));
  };
  const deleteFeedback = async (id) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/api/feedbacks/${id}`);
      alert(response.data.message);
      fetchFeedbacks(); 
    } catch (error) {
      console.error('Failed to delete feedback:', error);
      alert('Failed to delete feedback');
    }
  };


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

  return (
    <>
      <div className="mymenuCol">
        {feedbacks.length === 0 && 
          <h2
            className="fw-bold licolortwo"
            style={{ display: 'flex', justifyContent: 'center', paddingTop: '5%' }}
          >
            Feedbacks is Empty!
          </h2>}
            {feedbacks.map((fb) => (
              <div
                className="myorderpresentation card"
                key={fb.id}
                style={{
                    width:'auto',
                    height:'auto',
                  backgroundColor: "#f9f9f9",
                  padding: "15px",
                  borderRadius: "10px",
                  boxShadow: "0px 1px 4px rgba(0,0,0,0.1)",
                  position: "relative",
                  display:'flex',
                  flexWrap:'wrap'
                }}
              >
                <span className="position-absolute top-0 start-100 translate-middle p-2">
                  <button style={{ backgroundColor: 'transparent', border: 'none' }} onClick={()=>deleteFeedback(fb.id)}>
                    <MdDelete className="text-danger welcomeuser" />
                  </button>
                </span>
                <div 
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    flexWrap:'wrap',
                    gap:'20px',
                    justifyContent: 'space-between',
                    padding: '0px 7px',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <h4 className="borderneechey fs-6">
                      <IoMdContact className="text-danger welcomeuser" /> {fb.user_name}
                    </h4>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <MdEmail className="text-danger welcomeuser " />
                    <h4 className="borderneechey fs-6">{fb.email}</h4>
                  </div>
                </div>
 
                <p className="licolorpara fs-6" style={{paddingLeft:'10px',marginTop:'-20px'}}>{fb.description}</p> 
                <div>
                <h4 className="borderneechey fs-6">{formatDateTime(fb.created_at)}</h4>
              </div>
              </div>
            ))}
      </div>
    </>
  );
};

export default UserFeedbacks;
