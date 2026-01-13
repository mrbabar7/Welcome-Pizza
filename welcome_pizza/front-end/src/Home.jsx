import Banner from './components/Banner';
import ShowMenue from './components/ShowMenue';
import MyBox from './components/MyBox';
import FamilySpecial from './components/FamilySpecial';
import Drinks from './components/Drinks';
import Sides from './components/Sides';
import { useState } from 'react';
const Home =()=>{
    const [showItems,setShowItems]=useState('Menue');
    return(
        <>
              <div className="pizzaview">
      <ul className="nav col-12 col-md-auto mb-2  justify-content-center mb-md-0 ullisttwo">
        <li className={`khapa ${showItems === 'Menue' && "licolorlitwo"} `} onClick={()=>setShowItems('Menue')}> <a href="#" className="  licolorn">Menue</a></li>
        <li className={`khapa ${showItems === 'MYBox' && "licolorlitwo"} `} onClick={()=>setShowItems('MYBox')}><a href="#" className="licolorn">My Box</a></li>
        <li className={`khapa ${showItems === 'Family' && "licolorlitwo"} `} onClick={()=>setShowItems('Family')}><a href="#" className="licolorn">Family Special</a></li>
        <li className={`khapa ${showItems === 'Drinks' && "licolorlitwo"} `} onClick={()=>setShowItems('Drinks')}><a href="#" className="licolorn">Drinks</a></li>
        <li className={`khapa ${showItems === 'Sides' && "licolorlitwo"} `} onClick={()=>setShowItems('Sides')}><a href="#" className="licolorn">Sides</a></li>

      </ul>
      </div>
  {showItems === 'Menue' && <Banner></Banner> }
    <div className='showmenue'>
    
      {showItems === 'Menue' && <ShowMenue></ShowMenue>}
       {showItems === 'MYBox' && <MyBox></MyBox>}
       {showItems === 'Family' && <FamilySpecial></FamilySpecial>}
       {showItems === 'Drinks' && <Drinks></Drinks>} 
       {showItems === 'Sides' && <Sides></Sides>}
    </div>
        </>
    )
}
export default Home;