import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      // Count: 0,
      userInfo:{
        name:"dummy name",
        location:"default location",
        avatar_url:"http://dummy"

      }
    };

    // console.log("Child Constructor");
  }

  async componentDidMount(){
    // console.log("Child Component Did Mount");

    const data=await fetch("https://api.github.com/users/ankitdevhub")
    const json=await data.json();

    console.log(json);

    this.setState({
      userInfo:json,

    });





  }

  render() {
    // console.log("Child render");
    // const { Count } = this.state;
    return (
      <div className="user-card">
        {/* <h1>Count={Count}</h1> */}
        {/* <button
          onClick={() => {
            this.setState({
              Count: this.state.Count + 1,
            });
          }}
        >
          Count Increase
        </button> */}
        <img src={this.state.userInfo.avatar_url
} alt="" />
        <h2>Name:{this.state.userInfo.name}</h2>
        <h3>Location: {this.state.userInfo.location}</h3>
        <h4>contact:{this.props.contact}</h4>
      </div>
    );
  }
}

export default UserClass;
