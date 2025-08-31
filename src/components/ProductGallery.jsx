import React from "react";

const images = [
  "/images/main-con.png",
  "/images/re-img1.png",
  "/images/re-img2.png",
  "/images/re-img3.png",
  "/images/re-img4.png",
  "/images/re-img5.png",
  "/images/re-img6.png",
];

const ProductGallery = () => {
  return (
    <div className="gallery-grid">
      <img src="./images/main-con.png" className="gallery-img"/>
       <img src="./images/container-1.png" />
    </div>
  );
};

export default ProductGallery;
