# Namaste React -03

1-> JSX
->JS syntax which is easier to create react element

2->EcmaScript
->ES6
->JSX code is transpilled before it reaches the JS Engine-> PARCEL->Babel

3-> Babel is a package which helps in transpilling our JSX code so that the JS engine can understand

4-> React components
->class based components -> old way
->function based component -> new way

5-> function component
-> It is a normal js function which returns some piece if JSX or react element

# Namaste React -04

1-> props-> passing props to the component

2-> config driven UI

# Namaste React -07

1-> if no dependency array => useEffect is called on every render
2-> if dependency array is empty=[]=> useEffect os called on initial render (just once)
3-> if dependency array is [btnNameReact] => useEffect will be called whenever the btnNameReact is changed

4-> React rounter dom for rounting

-> npm install react-router-dom

5-> About Routes

import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";

import Error from "./components/Error";


6-> Link 

Link to ="" --> this is faster then our anchor tag

All these components are called SPA (single page Application) via client side routing



7-> 2 TYPES OF ROUTING
A-> CLIENT SIDE ROUTING->FAST
B-> SERVER SIDE ROUTING-> SLOW


# Namaste React -08

#1-> class based component


//syntax ->class

class UserClass extends React.Component{

    render(){
        return (

        )
    }

}

2-> use of props in class based component -> USING DESTRUCTOR
3-> How to create state variables in class based components?
ans-> using -> this.State={

}

3-> Explain Class based render cycle

-> render process(constructer and render)
-> commit process(component UI changes and componentDidMount)

# Namaste React -11

1-> Higher Order Function -> it takes the existing component and enhances it and return back to the component 

2-> debugging tool -> react dev tools

3-> controlled and uncontrolled component

4-> How to make accodians


# Namaste React -12

1-> REDUX




Redux is a JS library for predictable and maintainable global state management.

It helps you write applications that behave consistently, run in different environments (client, server, and native), and are easy to test. On top of that, it provides a great developer experience, such as live code editing combined with a time traveling debugger.

2-> slices

In Redux, particularly with Redux Toolkit, a "slice" refers to a self-contained unit of Redux logic and state that pertains to a specific feature or domain within an application. It's a way to organize and manage a portion of your overall Redux state in a modular and efficient manner.

3->dispatch(action)

# writing process in slices of redux
when you click on Add button then it dispatch(action) and then function is called(reducer) which changes the slices in redux

# Reading process from slices of redux

when the caet is upgraded after clicking the add button then we need to display the number like hhow many have been added like 2,3 etc with the help of (selector).This is known as subscribing to the store.

# STEPS 

1->installation-> Install @reduxjs/toolkit and react-redux

->npm i @reduxjs/toolkit
-> npm i react-redux


2->build the store
3->connect our store to our app
4->slice(cartslice)
5->dispatch(action)->reducer
6->selector








   