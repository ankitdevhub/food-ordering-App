import { addItem } from "../utils/cartSlice";
import { CDN_URL } from "../utils/constants";
import { useDispatch } from "react-redux";

const ItemList = ({ items }) => {

  const dispatch=useDispatch();

  const handleAddItem=(item)=>{
    //dispatch(action)
    dispatch(addItem(item));


  }




  return (
    <div className="p-4">
      {items.map((item) => {
        const info = item.card.info;
        const price = (info.price || info.defaultPrice || 0) / 100;

        return (
          <div
            key={info.id}
            className="flex justify-between items-start p-4 mb-6 border-b border-gray-200"
          >
            {/* Left: Text Info */}
            <div className="w-4/5 pr-4">
              <h3 className="text-lg font-medium text-gray-900 mb-1">
                {info.name}
              </h3>
              <p className="text-sm font-semibold text-gray-800 mb-1">
                ₹{price}
              </p>
              {info.description && (
                <p className="text-sm text-gray-500 leading-snug">
                  {info.description}
                </p>
              )}
            </div>

            {/* Right: Image with Add Button */}
            {info.imageId && (
              <div className="m-1 w-50 h-40  relative ">
                <img
                  src={CDN_URL + info.imageId}
                  alt={info.name}
                  className="w-full h-full object-cover rounded-md"
                />
                <button
                  className="absolute bottom-[-10px] left-1/2 transform -translate-x-1/2 bg-white border border-gray-300 text-green-600 text-sm font-semibold px-4 py-[2px] rounded-md shadow-sm hover:shadow-md"
                  onClick={() => handleAddItem(item)}
                  
                  

                >
                  Add +
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ItemList;
