import React from "react";
import OptimizedImage from "../components/optimized-image/OptimizedImage";

const Homepage = () => {
  return (
    <div>
      {/* Hero Section with LCP image */}
      <div className="hero-container">
        <OptimizedImage
          baseName="/images/spots/araych"
          alt="Araych Spot"
          width="1536"
          height="1024"
          critical={true}
        />
      </div>

      {/* Gallery Section */}
      <div className="image-grid">
        <OptimizedImage
          baseName="/images/spots/golden-point"
          alt="Golden Point Spot"
          // width="1536"
          // height="1024"
          // critical={true}
          
        />
        <OptimizedImage
          baseName="/images/spots/lasarga"
          alt="Lasarga Spot"
          // width="1536"
          // height="1024"
          // critical={true}
        />
        <OptimizedImage
          baseName="/images/spots/oum-lambour"
          alt="Oum Lambour Spot"
          // width="1536"
          // height="1024"
          // critical={true}

        />
      </div>
    </div>
  );
};

export default Homepage;
