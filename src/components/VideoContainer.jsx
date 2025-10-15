import React from "react";

const VideoContainer = () => {
  return (
    <div>
      <video autoPlay muted loop id="bg-video">
        <source src="video/gfp-astro-timelapse.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

export default VideoContainer;
