import { useEffect, useState } from "react";

const lines = [
    `Hello I am Cristiano Ronaldo`,
    `this is muhammad An=bu Bakr kHan Babgnjk`
];
const [lineIndex,setLineIndex] = useState(0);
const [currentText,setCurrentText] = useState('');
 
useEffect ( ()=>{
    if (lineIndex >= lines.length) return;
     const fullText = lines[lineIndex];
     const charIndex = 0;
     setCurrentText("");

     const charType =()=>{
         if(charIndex <= fullText.length){
            setCurrentText(fullText.slice(0,charIndex))
            charIndex++;
            setTimeout(charType,50);

         }
         else{
               setTimeout(()=>{
                   setLineIndex((prev) =>prev+1)
               },600)
         }
     }

},[]

)
// image slider horizontally

const extendImages = [...premiumMenue , premiumMenue[0]];
useEffect(()=>{
       const interval = setInterval(()=>{
           nextSlide();
       },4000)
       return clearInterval(interval);
},[currImage])

const nextSlide=()=>{
    if(currImage === premiumMenue.length){
        setTimeout(()=>{
        setTransiition(false);
        setCurrImage(0);
        },500)
       
    }else{
        setTransiition(true);
        currImage((prev) => prev+1)
    }
}

