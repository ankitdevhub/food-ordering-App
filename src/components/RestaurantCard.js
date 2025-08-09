import { useContext } from "react";
import { CDN_URL } from "../utils/constants";
import UserContext from "../utils/UserContext";

const RestaurantCard = ({ resData }) => {
  const { name, cloudinaryImageId, cuisines, avgRating, sla } = resData.info;
  
  const {loggedInUser}=useContext(UserContext);
  return (
    <div className="m-2.5 p-2.5 w-[250px] bg-blue-200 hover:bg-amber-300 rounded-3xl ">
      <img
        className="rounded-xl"
        src={CDN_URL + cloudinaryImageId}
        alt="res-logo"
      />
      <h3 className="font-bold py-2 text-xl">{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{avgRating} stars</h4>
      <h4>{sla.deliveryTime} mins</h4>
      <h4>User : {loggedInUser}</h4>
    </div>
  );
};

//Highter order component
// export const withPromotedLabel = (RestaurantCard) => {
//   return (props) => {
//     return (
//       <div>
//         <label className="absolute bg-black text-white rounded-md">Promoted</label>
//         <RestaurantCard {...props}/>
//       </div>
//     );
//   };
// };



//higher order components
export const withPromotedLabel=(RestaurantCard)=>{
  return (props)=>{
    return (
      <div>
      <label className="absolute bg-black text-white rounded-md">Too good</label>
      <RestaurantCard {...props}/>
      
      </div>
    )
  }

}
export default RestaurantCard;
