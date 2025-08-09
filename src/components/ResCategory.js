import { useState } from "react";
import ItemList from "./ItemList";

const ResCategory = ({ data,showItems, setshowIndex }) => {
  // const [showItems, setshowItems] = useState(false);

  const handleclick = () => {
    // if (showItems === false) {
    //   setshowItems(true);
    // } else {
    //   setshowItems(false);
    // }
    setshowIndex();


  };
  return (
    <div className="w-6/12 mx-auto my-4 bg-gray-50 shadow-lg p-6 text-left text-lg">
      <div className="cursor-pointer">
        <span
          className="font-bold text-lg block mb-4 cursor-pointer"
          onClick={handleclick}
        >
          {data.title} ({data.itemCards.length} item
          {data.itemCards.length !== 1 ? "s" : ""})
        </span>

        {/* Center the list items */}
        <div className="text-left inline-block">
          {showItems ? <ItemList items={data.itemCards} /> : null}
        </div>
      </div>
    </div>
  );
};

export default ResCategory;
