import React from 'react'
import Buttons from './Buttons';

const Second = (props) => {
  return (
    <>
      <div className="mb-10">
        <span className="text-black text-lg font-semibold">{props.company}</span>
        <span className="text-xs text-gray-500"> {props.daysAgo} days ago</span>
        <h2 className="text-2xl font-bold text-slate-900">
          {props.position}
        </h2>
        <div className="mt-3">
          <Buttons b1={props.b1}/>
          <Buttons b2={props.b2}/>
        </div>
      </div>
    </>
  );
}

export default Second