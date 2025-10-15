import React, { useEffect } from "react";
import "./Gallery.css";

const Gallery = () => {
  return (
    <li data-page-no="2" className="px-3">
      <div className="mx-auto position-relative gallery-container">
        <div className="circle intro-circle-1"></div>
        <div className="circle intro-circle-2"></div>
        <div className="mx-auto tm-border-top">
          <div className="container">
            <img className="image" src="img/gallery-img-01.jpg" alt="Image" />
            <div className="overlay">
              <div className="text">Hello World</div>
            </div>
          </div>
          <div className="card">
            <img
              className="card-img"
              src="img/gallery-img-02.jpg"
              alt="Image"
            />
            <div className="card-img-overlay">
              <div className="card-title">Hello World</div>
            </div>
          </div>
          <img class="image" src="img/gallery-img-03.jpg" alt="Image" />
          <img class="image" src="img/gallery-img-04.jpg" alt="Image" />
          <img class="image" src="img/gallery-img-05.jpg" alt="Image" />
          <img class="image" src="img/gallery-img-06.jpg" alt="Image" />
          <img class="image" src="img/gallery-img-07.jpg" alt="Image" />
          <img class="image" src="img/gallery-img-08.jpg" alt="Image" />
          {/* <figure className="effect-julia item">
            <img src="img/gallery-img-01.jpg" alt="Image" />
            <figcaption>
              <div>
                <p>Julia dances in the deep dark</p>
              </div>
              <a href="#">View more</a>
            </figcaption>
          </figure>
          <figure className="effect-julia item">
            <img src="img/gallery-img-02.jpg" alt="Image" />
            <figcaption>
              <div>
                <p>Julia dances in the deep dark</p>
              </div>
              <a href="#">View more</a>
            </figcaption>
          </figure>
          <figure className="effect-julia item">
            <img src="img/gallery-img-03.jpg" alt="Image" />
            <figcaption>
              <div>
                <p>Julia dances in the deep dark</p>
              </div>
              <a href="#">View more</a>
            </figcaption>
          </figure>
          <figure className="effect-julia item">
            <img src="img/gallery-img-04.jpg" alt="Image" />
            <figcaption>
              <div>
                <p>Julia dances in the deep dark</p>
              </div>
              <a href="#">View more</a>
            </figcaption>
          </figure>
          <figure className="effect-julia item">
            <img src="img/gallery-img-05.jpg" alt="Image" />
            <figcaption>
              <div>
                <p>Julia dances in the deep dark</p>
              </div>
              <a href="#">View more</a>
            </figcaption>
          </figure> */}
        </div>
      </div>
    </li>
  );
};

export default Gallery;
