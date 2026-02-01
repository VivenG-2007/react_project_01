import React from "react";
import {CornerDownRight} from "lucide-react"
const Navbar=()=>{
    return(
        <div className="h-23 bg-black text-white p-5">
            <div className="flex items-center justify-between">
                <h4 className="font-bold text-gray-200 text-4xl pl-15">Target Audiance</h4>
                <h3 className="flex mr-15 mt-3 select-none text-gray-200 rounded-3xl p-2 hover:bg-gray-700 hover:text-white"><CornerDownRight />Digital Banking Platform</h3>
            </div>
        </div>
    )
}
export default Navbar