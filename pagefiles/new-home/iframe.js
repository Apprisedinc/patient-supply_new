import React, { useRef } from "react";
import phoneImg from '../../images/home/phone.png';
import cameraImg from '../../images/home/camera.png';

const FacePop = () => {

  return (
    <div className="home-video-inner mx-auto ">
      <iframe
        className="embed-responsive-item"
        src="https://www.videoask.com/f6w39e4k3"
        allow="camera ; microphone ; autoplay ; encrypted-media ; fullscreen ; display-capture ;"

        name="myiFrame"
        scrolling="no"
        frameBorder="1"
        allowFullScreen
      />
    </div>
  );
};

export default FacePop;
