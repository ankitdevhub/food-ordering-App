import { useEffect, useState, useContext } from "react";
import RestaurantCard from "./RestaurantCard";
import resObj from "../utils/resObj";
import { Link } from "react-router-dom";
// import { withPromotedLabel } from "./RestaurantCard";
import { withPromotedLabel } from "./RestaurantCard";
import UserContext from "../utils/UserContext";
const Body = () => {
  //state variable

  const [listOfRestaurant, setListOfRestaurant] = useState(resObj);

  const [filterListofRestaurants, setfilterListofRestaurant] =
    useState(listOfRestaurant);

  console.log("rendered again");

  // useEffect(()=>{
  //   console.log("useEffect called");
  //   fetchData();

  // },[]);

  // const fetchData=async ()=>{
  //   const data= await fetch("https://thingproxy.freeboard.io/fetch/https://www.swiggy.com/mapi/restaurants/list/v5?offset=0&is-seo-homepage-enabled=true&lat=12.9628669&lng=77.57750899999999&carousel=true&third_party_vendor=1");
  //   const json= await data.json();
  //   console.log(json);

  //   console.log(json.data.cards[1].card.card?.gridElements.infoWithStyle.restaurants);

  //   setListOfRestaurant(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);

  // }

  const [searchText, setSearchText] = useState("");

  // const RestaurantCardPromoted=withPromotedLabel(RestaurantCard);

  const Rescardpromoted = withPromotedLabel(RestaurantCard);

  const {loggedInUser,setUserName}=useContext(UserContext)

  return (
    <div className="body">
      <div className="flex">
        <div className="search p-5 m-4">
          <input
            type="text"
            className="border border-solid border-black "
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
          <button
            className="px-2 py-2 bg-green-100 m-4 rounded-xl"
            onClick={() => {
              const filteredRestaurant = listOfRestaurant.filter((res) =>
                res.info.name.toLowerCase().includes(searchText.toLowerCase())
              );
              setfilterListofRestaurant(filteredRestaurant);
            }}
          >
            Seach
          </button>
        </div>
        <button
          className="filter-btn px-2 m-10 rounded-md bg-amber-200"
          onClick={() => {
            const filteredList = listOfRestaurant.filter(
              (res) => res.info.avgRating > 4.5
            );
            setfilterListofRestaurant(filteredList);
            console.log(listOfRestaurant);
          }}
        >
          Top Rated Restaurants
        </button>
      </div>

      <div className="search m-4 p-4 flex items-center">
        <label >UserName :</label>
        <input
        
          type="text"
          className="border border-black p-2 rounded "
          placeholder="UserName"
          value={loggedInUser}
          onChange={(e)=>setUserName(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap">
        {filterListofRestaurants.map((res) => (
          <Link key={res.info.id} to={"/restaurants/" + res.info.id}>
            {/* {
              res.info.promoted ? (<RestaurantCardPromoted resData={res}/>):(<RestaurantCard  key={res.info.id} resData={res} />)
            } */}

            {res.info.promoted ? (
              <Rescardpromoted resData={res} />
            ) : (
              <RestaurantCard key={res.info.id} resData={res} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
