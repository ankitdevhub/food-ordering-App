import { useState ,useContext} from "react";
import { LOGO_URL } from "../utils/constants";
import { Link } from "react-router-dom";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";


const Header = () => {
  const [btnNameReact, setbtnNameReact] = useState("login");

  const {loggedInUser}=useContext(UserContext);

  //substribing to the store using a selector
  const cartItems=useSelector((store)=>store.cart.items);
  

  return (
    <div className="flex justify-between bg-green-200 shadow-lg mu-2">
      <div className="logo-container">
        <img className="w-60" src={LOGO_URL} alt="logo" />
      </div>
      <div className="nav-items flex items-center ">
        <ul className="flex p-10 m-15 space-x-3">
          <li className="px-5 bg-amber-200   rounded-md">
            <Link to="/">Home</Link>
          </li>
          <li className="px-5 bg-amber-500   rounded-md">
            <Link to="/About">AboutUs</Link>
          </li>
          <li className="px-5 bg-blue-200   rounded-md">
            <Link to="/Contact">Contact Us</Link>
          </li>
          <li className="px-5 font-bold  bg-amber-200   rounded-md">
            <Link to= "/Cart">Cart-({cartItems.length})</Link>
          </li>
          <button
            className=" bg-red-200 p-0.5"
            onClick={() => {
              if (btnNameReact == "login") {
                setbtnNameReact("logout");
              } else if (btnNameReact == "logout") {
                setbtnNameReact("login");
              }
            }}
          >
            {btnNameReact}
          </button>
          <li className="px-5  bg-amber-200   rounded-md">{loggedInUser}</li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
