import React, { useState } from "react";

const ProductOptions = () => {
   

  return (
    <div className="product-options">
      {/* Size Selection */}
      <div className="size-options">
        <h4 className="size-head">SIZE (SELECT ONE)</h4>
        <h4 className="size-head">Varient:125g|4.4oz</h4>
        <div className="size-list">
          <img src="/images/img-4.png" alt="size1" />
          <img src="/images/img-3.png" alt="size2" />
          <img src="/images/img-2.png" alt="size3" />
          <img src="/images/img-7.png" alt="size4" />
          <img src="/images/img-6.png" alt="size5" />
          <img src="/images/img-5.png" alt="size6" />
          <img src="/images/img-1.png" alt="size7" />
          
        </div>
      </div>

      {/* Purchase Options */}
      <div className="purchase-options">
        <h1 className="size-heading">Payment Option (One select)</h1>
        <div className="purchase-btn"> 
        <button className="one-time">One-time purchase <span>$55.88 USD</span></button>
        <button className="subscribe">Subscribe & Save 20%<span> $44.70 USD</span></button>
      </div>
      </div>

      {/* Quantity */}
      <div className="quantity">
        <h1 className="size-heading">SELECT QUELITY</h1>
        <div className="btoon-space">
        
        <button   className="button-back">
          <p>-</p>
          <p>1</p>
          <p>+</p>
        </button>
         
        
        <button className="add-cart">ADD TO CART</button>
        
      </div>
      </div>
    </div>
  );
};

export default ProductOptions;
