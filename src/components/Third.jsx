import React from 'react'

const Third = (props) => {
  return (
    <>
      <div className="flex justify-between mt-6 border-t pt-4 border-gray-300">
        <div>
          <p className="text-lg text-slate-900 font-semibold">${props.rate}/hr</p>
          <p className="text-xs text-gray-500">{props.location}</p>
        </div>
        <button className="bg-black text-white  rounded-lg px-5 ">
          Apply now
        </button>
      </div>
    </>
  );
}

export default Third