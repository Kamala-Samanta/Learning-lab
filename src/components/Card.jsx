import React from "react";
import First from "./First";
import Second from "./Second";
import Third from "./Third";


const Card = (props) => {
  return (
    <div>
      
      <div className="h-96 w-80 p-6 bg-white flex flex-col justify-between rounded-3xl shadow-lg mx-auto">

        <First imgsrc={props.imgsrc} company={props.company} />

        <Second company={props.company} position={props.position} daysAgo={props.daysAgo} b1={props.b1} b2={props.b2} />

        <Third rate={props.rate} location={props.location} />
      </div>
    </div>
  );
};

export default Card;
