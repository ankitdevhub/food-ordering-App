import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ResCategory from "./ResCategory";
const ResturantMenu = () => {
  const [resInfo, setResInfo] = useState(null);
  const { resId } = useParams();

  const [showIndex,setshowIndex]=useState(null);

  const handleSetIndex = (index) => {
  if (showIndex === index) {
    setshowIndex(null); // collapse
  } else {
    setshowIndex(index); // expand new one
  }
};

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    const data = await fetch(
      "https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9628669&lng=77.57750899999999&restaurantId=" +
        resId +
        "&submitAction=ENTER"
    );
    const json = await data.json();

    console.log(json.data.cards[2].card.card.info);
    setResInfo(json?.data);
  };

  // Don't try to render if resInfo is not loaded yet
  if (!resInfo) return <h1>Loading...</h1>;

  const { name, cuisines, costForTwoMessage } =
    resInfo.cards[2]?.card?.card?.info;

  const { itemCards } =
    resInfo?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card?.card;

  console.log(resInfo?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards);

  const categories =
    resInfo?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(
      (c) =>
        c?.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    );

  console.log(categories);

  return (
    <div className="text-center font-bold my-6 ">
      <h1 className="text-2xl">{name}</h1>
      <h2 className="text-lg">
        {cuisines.join(" , ")} - {costForTwoMessage}
      </h2>
      {categories.map((category , index) => (
        // this is controlled component
        <ResCategory
          key={category.card.card.title}
          data={category?.card?.card}
          showItems={ index===showIndex ? true : false}
          // setshowIndex={()=>setshowIndex(index)}
          setshowIndex={()=>handleSetIndex(index)}
        />
      ))}
    </div>
  );
};

export default ResturantMenu;
