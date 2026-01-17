import React from 'react'
import { Bookmark } from "lucide-react";

const First = (props) => {
  return (
    <>
      <div className="flex justify-between">
        <div className="h-16 w-16 rounded-full overflow-hidden bg-blue-500 border-4 border-white shadow-md">
          <img
            className="h-full w-full object-cover"
            src={props.imgsrc}
            alt={props.company}
          />
        </div>
        <div>
          <button className=" flex items-center text-slate-400 border font-semibold border-gray-300 rounded-lg px-2">
            Save
            <Bookmark size={18} />
          </button>
        </div>
      </div>
    </>
  );
}

export default First