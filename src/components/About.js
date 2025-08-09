import User from "./User";
import UserClass from "./UserClass";
import React from "react";
import UserContext from "../utils/UserContext";

class About extends React.Component{
    constructor(props){
        super(props);

        console.log("parent Constructor");

    }

    componentDidMount(){
    console.log("Parent Component Did Mount");

  }
    

    render(){
        console.log("render")
         return (

        <div>
            <h1>About</h1>
            <div >
                LoggedInUser: 
                <UserContext.Consumer >
                    {({loggedInUser})=><h1 className="text-xl">
                        {loggedInUser}
                        
                        </h1>}

                </UserContext.Consumer>
            </div>
            
            <h2>This is Namaste React Project</h2>
            {/* <User name={"Ankit (function)"}></User> */}
            <UserClass name={"Ankit (class based)"} location = {"Shillong Class"} contact={"@Ankit (class)"}></UserClass>
        </div>
    )

    }
}


// const About = ()=>{
//     return (

//         <div>
//             <h1>About</h1>
            
//             <h2>This is Namaste React Project</h2>
//             {/* <User name={"Ankit (function)"}></User> */}
//             <UserClass name={"Ankit (class based)"} location = {"Shillong Class"} contact={"@Ankit (class)"}></UserClass>
//         </div>
//     )



// }

export default About;