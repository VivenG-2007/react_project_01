import React from "react";
import Navbar from "./navbar"
import Page1 from "./page1"
const Section1=(props)=>{
    console.log(props.user)
    return (
        <div className="h-screen w-full bg-black">
            <Navbar />
            <div className="m-10 mr-40 flex bg-gray-800 text-white">
            <Page1 user={props.user}/>
            </div>
        </div>
    )
}
export default Section1