import MoreValueDeals from "./MoreValue";
import PremiumDeals from "./PremiumDeals";
import DailyDeals from "./DailyDeals";
const ShowMenue=()=>{
    return(
        <div >
         <PremiumDeals></PremiumDeals>
         <MoreValueDeals></MoreValueDeals>
         <DailyDeals></DailyDeals>
        </div>
    )
}
export default ShowMenue;