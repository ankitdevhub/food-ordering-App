import { useState } from "react";

const User=(props)=>{
    const [Count,setCount]=useState(0);
    
    return (
        <div className="user-card">
            <h1>Count={Count}</h1>
            <h2>Name:{props.name}</h2>
            <h3>Location: Shillong</h3>
            <h4>contact:@Ankit</h4>
        </div>


    )
}
export default User;


