import React from "react";
import Lefttext from "./lefttext";
import Image from "./imagecontainer";
import { MoveUpRight } from "lucide-react";


const Page1 = (props) => {
    return (
        <div className="flex h-150 items-start  ">
            <div className="px-8 py-6">
                <div className="font-bold text-3xl w-[320px] pb-7 ml-15">
                    Prospective Customer Segmentation
                </div>
                <Lefttext />
                <MoveUpRight className="mt-34 h-15 ml-20 w-15 text-white cursor-pointer hover:text-gray-300" />
            </div>
            <div id="right" className="flex flex-nowrap gap-10 w-200 overflow-x-auto">
                {props.user.map(function(elem){
                   return( <Image img={elem.img} intro={elem.intro} />)
                })} 
                   
            </div>
        </div>
    );
};

export default Page1;
