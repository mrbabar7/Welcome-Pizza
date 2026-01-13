import { useContext, useState } from "react";
import { MenueItems } from "../store/ContextProvider";
const ChangeMenue=()=>{
    const {addPizzaItem} = useContext(MenueItems);
    const [pizzaName,setPizzaName]= useState([]);
    const [pizzaPrice,setPizzaPrice]= useState([]);
    const [pizzaDesc,setPizzaDesc]= useState([]);
    const [pizzaImage,setPizzaImage]=useState('');
    const [emptyMessage,setEmptyMessage] = useState(false);
    const [successMessage,setSuccessMessage] = useState(false);
    const nameChange=(event)=>{
        setPizzaName(event.target.value);
    }
    const imageChange=(event)=>{
        setPizzaImage(event.target.value);
    }
    const descChange=(event)=>{
        setPizzaDesc(event.target.value);
    }
    const priceChange=(event)=>{
        setPizzaPrice(event.target.value);
    }
const handleSubmit = (dealType) => (event) => {
  event.preventDefault();
  if(pizzaName.length === 0 || pizzaPrice.length === 0 || pizzaDesc.length === 0 || pizzaImage.length === 0){
    setEmptyMessage(true);
  }
  else{
    setEmptyMessage(false);
    setSuccessMessage(true);
    addPizzaItem(pizzaName, pizzaPrice, pizzaDesc, pizzaImage, dealType);
  }
  
};
    return(
        <>
         <div className="card mt-3 mt-lg-0" style={{width: "auto",height:"auto" , borderRadius:'10px'}}>
  <div className="menueshow">
  <h2 className="fw-bold licolormenue">Menue Items</h2>
  </div>
   {/* lets start */}
   <form className="row g-3 showmenue" style={{paddingTop:'20px'}} >
  <div className="col-md-6">
  
    <label htmlFor="name" className="form-label fw-bold licolorpara">Item Name</label>
    <input type="text" className="form-control" id="name" onChange={nameChange} value={pizzaName}/>
  </div>
  <div className="col-md-6">
    <label htmlFor="img" className="form-label fw-bold licolorpara">Item Image</label>
    <input type="text" className="form-control" name="image"  
    onChange={imageChange} value={pizzaImage} />
  </div>
  <div className="col-md-6">
    <label htmlFor="description" className="form-label fw-bold licolorpara">Item Description</label>
    <textarea rows={3} type="text" className="form-control" id="description" onChange={descChange} value={pizzaDesc}/>
  </div>
  <div className="col-md-3">
    <label htmlFor="price" className="form-label fw-bold licolorpara">Price</label>
    <input type="text" className="form-control" id="price" onChange={priceChange} value={pizzaPrice}/>
  </div>
  {emptyMessage && 
  <div className="col-md-3" style={{display:'flex', justifyContent:'center',alignItems:'center'}}>
    <h4 className="text-danger fw-bold">All Fields must be filled</h4>
  </div>}
  {successMessage && 
  <div className="col-md-3" style={{display:'flex', justifyContent:'center',alignItems:'center'}}>
    <h4 className="licolorpara fw-bold">Added Successfully!</h4>
  </div>}
  <div className="pizzabodytwo">
    <div className="card-body">
  <button type="button" className="mybtnfour" onClick={handleSubmit('daily')}>Add Daily Item</button>
  </div>
  <div className="card-body">
  <button type="button" className="mybtnfour" onClick={handleSubmit('value')}>Add Value Item</button>
  </div>
  <div className="card-body">
  <button type="button" className="mybtnfour" onClick={handleSubmit('premium')}>Add Premium Item</button>
  </div>
  <div className="card-body">
  <button type="button" className="mybtnfour" onClick={handleSubmit('grandbox')}>My Box Grand</button>
  </div>
  <div className="card-body">
  <button type="button" className="mybtnfour" onClick={handleSubmit('mybox')}>My Box Item</button>
  </div>
  <div className="card-body">
  <button type="button" className="mybtnfour" onClick={handleSubmit('couple')}>Happy Couple</button>
  </div>
  <div className="card-body">
  <button type="button" className="mybtnfour" onClick={handleSubmit('family')}>Add Family Item</button>
  </div>
  <div className="card-body">
  <button type="button" className="mybtnfour" onClick={handleSubmit('drink')}>Add Drinks</button>
  </div>
  <div className="card-body">
  <button type="button" className="mybtnfour" onClick={handleSubmit('chicken')}>Add Chicken Corner</button>
  </div>
  <div className="card-body">
  <button type="button" className="mybtnfour" onClick={handleSubmit('bread')}>Add Bread Fries</button>
  </div>

  </div>
</form>
  
  </div>
        </>
    )
}
export default ChangeMenue;