import ProductGallery from "./ProductGallery"
import ProductInfo from "./ProductInfo";
import ProductOptions from "./ProductOptions";
import BundleSection from "./BundleSection";
import FinalSection from "./FinalSection";
const ProductPage=()=>{
  return(
     <div className="product-container">
      <div className="gallery-section">
        <ProductGallery />


      </div>
      <div className="info-section">
       <ProductInfo />
       <ProductOptions />
       <BundleSection />
        <FinalSection />
      </div>

     </div>
  )
}
export default ProductPage