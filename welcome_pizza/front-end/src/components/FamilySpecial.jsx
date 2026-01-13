import { useContext, useEffect, useState } from 'react';
import { MenueItems } from '../store/ContextProvider.jsx';
import CartModal from './CartModal.jsx';
import FamilyOffers from './FamilyOffers.jsx';
const FamilySpecial = () => {
  const { coupleMenue } = useContext(MenueItems);
  const [currImage, setCurrImage] = useState(0);
  const [cartModal, setCartModal] = useState(false);
  const [selectedPizza, setSelectedPizza] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const extendedImages = [...coupleMenue, coupleMenue[0]];

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, [currImage]);

  const nextSlide = () => {
    if (currImage === coupleMenue.length) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrImage(0);
      }, 500);
    } else {
      setIsTransitioning(true);
      setCurrImage((prevIndex) => prevIndex + 1);
    }
  };

  const handleCartOpen = (pizza) => {
    setCartModal(true);
    setSelectedPizza(pizza);
  };

  // if (!coupleMenue || coupleMenue.length === 0) {
  //   return <p>Loading premium deals...</p>;
  // }

  return (
    <>
      <h2 className="fw-bold licolortwo premium">HAPPY COUPLE OFFERS</h2>
      
      <div className="bannerImgScrool">
      {coupleMenue.length === 0 ? <h2 className="fw-bold licolortwo" style={{display:'flex',justifyContent:'center',paddingTop:'5%'}}>Not Available!</h2> :
        <div
          className="slider"
          style={{
            transform: `translateX(-${currImage * 100}%)`,
            transition: isTransitioning ? 'transform 0.5s ease-in-out' : 'none',
            display: 'flex',
          }}
        >
          {extendedImages.map((img, index) => (
            <img
              key={index}
              src={img.image_url}
              alt={`Slide ${index + 1}`}
              onClick={() => handleCartOpen(img)}
              style={{
                objectFit: 'cover',
                width: '100%',
                maxHeight: '280px',
                flexShrink: 0,
                cursor: 'pointer',
                borderRadius: '20px',
              }}
            />
          ))}
        </div>
      }
      </div>

      {cartModal && selectedPizza && (
        <CartModal
          setCartModal={setCartModal}
          selectedPizza={selectedPizza}
          setSelectedPizza={setSelectedPizza}
        />
      )}
      <FamilyOffers></FamilyOffers>
    </>
  );
};
export default FamilySpecial;