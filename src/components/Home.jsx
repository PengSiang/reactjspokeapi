import React from "react";

const Home = () => {
  return (
    <li className="px-3" data-page-no="1">
      <div className="position-relative page-width-1 page-right tm-border-top tm-border-bottom">
        <div className="circle intro-circle-1"></div>
        <div className="circle intro-circle-2"></div>
        <div className="circle intro-circle-3"></div>
        <div className="circle intro-circle-4"></div>
        <div className="tm-bg-dark content-pad">
          <h2 className="mb-4">Welcome to Astro Montion - Poke API</h2>
          <p className="mb-4">
            This HTML template is from{" "}
            <a
              rel="sponsored"
              href="https://templatemo.com/tm-560-astro-motion"
              target="_blank"
            >
              Astro Motion Template
            </a>
          </p>
          <p>
            Information in gallery is from{" "}
            <a rel="sponsored" href="https://pokeapi.co/" target="_blank">
              Poke API
            </a>
          </p>
        </div>
      </div>
      {/* </div> */}
    </li>
  );
};

export default Home;
