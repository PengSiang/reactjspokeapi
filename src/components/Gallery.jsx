import React, { useEffect, useState } from "react";
import Card from "./Card";
import axios from "axios";

const Gallery = () => {

  const [data, setData] = useState([]);
  const [gallery, setGallery] = useState([]);

  useEffect(() => {
    axios.get("https://pokeapi.co/api/v2/pokemon?offset=0&limit=8").then(response => {
      setData(response.data);
    })
  }, []);

  const addObjectToArray = (newObject) => {
        setGallery((prevArray) => [...prevArray, newObject]);
      };

  useEffect(() => {
    if(data.results){
      setGallery([]);
      data.results.map((item) => {
        axios.get(item.url).then(response => {
          addObjectToArray(response.data);
        })
      })
    }
  }, [data]);

  const handleNext = () => {
    axios.get(data.next).then(response => {
      setData(response.data);
    })
  }
  
  const handlePrev = () => {
    axios.get(data.previous).then(response => {
      setData(response.data);
    })
  }
  
  return (
    <li data-page-no="2" className="px-3">
      <div className="mx-auto position-relative gallery-container">
        <div className="circle intro-circle-1"></div>
        <div className="circle intro-circle-2"></div>
        <div className="mx-auto tm-border-top">
          <div className="w3-bar">
            {data.previous && <button className="w3-button w3-left w3-light-grey" onClick={handlePrev}>Prev</button>}
            {data.next && <button className="w3-button w3-right w3-green" onClick={handleNext}>Next</button>}
          </div>
          <div className="row">
            {gallery.map((gal) => (
              <Card name={gal.name} height={gal.height} weight={gal.weight} src={gal.sprites.front_default} />
            ))}
          </div>
        </div>
      </div>
    </li>
  );
};

export default Gallery;
