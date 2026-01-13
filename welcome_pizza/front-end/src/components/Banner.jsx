import { useContext,useState,useEffect } from "react";
import { MenueItems } from "../store/ContextProvider";
const Banner =()=>{
  const {user}= useContext(MenueItems);
  const lines = [
    `Assalam-o-Allaikum!`,
    `Welcome Pizza – Fresh, Hot, Spicy, & Delicious!`,
    `"Craving Pizza? We Deliver Happiness in Every Bite!"`,
    `"Whether you're dining in, picking up, ordering online, we’re here to serve you sizzling flavors with a smile."`,
    `Fast Delivery | Premium Quality | Unforgettable Taste`,
  ];
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [allTypedLines, setAllTypedLines] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  useEffect(() => {
    if (currentLineIndex >= lines.length) return;

    const fullLine = lines[currentLineIndex];
    let charIndex = 0;
    setCurrentText("");
    setIsTyping(true);
    const typeChar = () => {
      if (charIndex <= fullLine.length) {
        setCurrentText(fullLine.slice(0, charIndex));
        charIndex++;
        setTimeout(typeChar,50); // typing speed
      }  else {
        setIsTyping(false);
        setAllTypedLines((prev) => [...prev, fullLine]);
        setTimeout(() => {
          setCurrentLineIndex((prev) => prev + 1);
        }, 600); // delay before next line starts
      }
    };

    typeChar();
  
  }, [currentLineIndex]);
    return(
        <>
        <div className="container col-xxl-8 px-3  py-4 mt-4 mt-lg-0">
    <div className="row flex-lg-row-reverse flex-md-row-reverse bn-img-query">
      <div className="col-10 col-md-6 col-lg-6 imgflex ">
            <img src='/src/images/bannerpizzaimg.png'
 className="d-block  img-fluid borderRadius  img-under" alt="Bootstrap Themes" width="100%" height="100%" loading='lazy'/>
      </div>
          <div className="col-lg-6 col-md-6 col-12 text-center py-2 py-lg-4 px-4 px-md-0">
          <h2 className="fw-bolder fs-3 text-red licolortwo ">Dear, {user.user_name}</h2>
      {allTypedLines.map((line, idx) => (
        <h3 key={idx} className=" text-wrap fw-bold text-my">{line}</h3>
      ))}
  {isTyping && (
    <h3 className=" text-wrap fw-bold text-violet lh-1 mb-3">
      {currentText}
      <span className="blinking-cursor">|</span>
    </h3>
  )}
    </div>
    </div>
  </div>
        
        </>
    )
}
export default Banner;
