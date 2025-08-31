import React from "react";
import ReviewsStars from "./ReviewsStars";

const ProductInfo = () => {
  return (
    <div className="product-info">
      <h1 className="produ-info-head">Manuka Honey</h1>
      <h2>
        UMF™ <span>24+</span> <br />
        MGO <span>1122+</span>
      </h2>
      <button className="info-btn">What is UMF and MGO?</button>
      
      <div className="reviews">
        <p>The Optimiser</p>
        <div>
        <ReviewsStars /> <span>825 Reviews</span>
        </div>
      </div>

      <p className="description">
        For those times in life when quality comes first. This pure UMF™ 24+ Manuka 
        Honey is powerfully active, sourced from wild and rugged locations around 
        Aotearoa New Zealand and great for almost all uses. It has a full, delicious 
        flavour and your body will love you for it.
      </p>

      <div className="certifications">
        <img src="/images/re-img-6.png" alt="cert1" />
        <img src="/images/re-img-1.png" alt="cert2" />
        <img src="/images/re-img-2.png" alt="cert3" />
        <img src="/images/re-img-3.png" alt="cert4" />
        <img src="/images/re-img-5.png" alt="cert-5"/>
        <img src="/images/re-img-4.png" alt="cert6" />
      </div>
    </div>
  );
};

export default ProductInfo;
