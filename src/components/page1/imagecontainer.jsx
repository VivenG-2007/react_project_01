import React from "react";
import {ChevronRight} from 'lucide-react'

const ImageContainer = (props) => {
    return (
        <div className="flex mt-20 h-120 w-60 mb-10 justify-between relative pl-1 pr-1 shrink-0">
            <div className="w-60">
                <div className="absolute left-6 top-6 bg-black text-white rounded-r-full rounded-l-full pl-4 pt-2 pb-2 pr-4">
                    1
              </div>
                <img className="object-cover rounded-4xl w-70 h-full" src={props.img} alt="" />
                <div className="absolute left-0 bottom-20 w-50 ml-5 font-bold  text-black bg-white opacity-65 select-none">
                   Lorem ipsum dolor sit, amet consectetur adipisicing elit. Itaque, sequi iste? Accusantium, debitis itaque unde fugiat aspernatur error placeat cumque sed iste beatae.   
                </div>
                <div className="absolute left-7 bottom-6 bg-blue-700 text-white w-30 h-10 font-bold pr-4 pl-4 p-2 rounded-4xl">
                    underrated
                </div>
                <div className="absolute left-38 bottom-6 bg-blue-700 font-white font-bold pr-2 pl-2 p-2 rounded-4xl"><ChevronRight /></div>
            </div>            
        </div>
    )
}
export default ImageContainer