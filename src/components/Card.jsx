import React from 'react'

import "./Card.css";

const Card = ({src, alt, name, height, weight}) => {
  return (
    <div className="flip-card">
      <div className="flip-card-inner">
        <div className="flip-card-front">
          <img
            src={src}
            alt={alt}
            // style={{ width: "150px", height: "150px" }}
          />
        </div>
        <div className="flip-card-back">
          <h1>{name}</h1>
          <p>Height: {height}</p>
          <p>Weigth: {weight}</p>
        </div>
      </div>
    </div>
  );
}

export default Card