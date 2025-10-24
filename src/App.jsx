import Navbar from "./Component/Navbar/Navbar";
import { Marque } from "./Component/Marque/Marque";
import { HeroSection } from "./Component/HeroSection/HeroSection";
import { ProductBox } from "./Component/ProductBox/ProductBox";
import CategorySection from "./Component/CatagoryProduct/Catogry";
import { LineSection } from "./Component/LineSection/LineSection";
import { Tshirt } from "./Component/TrendingTshirt/Tshirt";
import { HeroSection2 } from "./Component/HeroSection/HeorSection2/HeroSection2";
import { FeatureProduct } from "./Component/FeatureProduct/FeatureProduct";
import { FeatureLine } from "./Component/FeatureProduct/FeatureLine/FeatureLine";
import { Collection } from "./Component/Collection/Collection";
import { HeroSection3 } from "./Component/HeroSection/HeroSection3/HeroSection3";
import { OfferCollection } from "./Component/Collection/OfferCollection/OfferCollection";
import { ProductPolicy } from "./Component/HeroSection/ProductPolicy/ProductPolicy";
import { SubscribeInputBox } from "./Component/SubScribeInputBox/SubscribeInputBox";
import { Footer } from "./Component/Footers/Footer";

function App() {
  return (
    <>
      <Marque />
      <Navbar />

      {/* ✅ Grid wrapper */}
      <div className="main-grid">
        <HeroSection />
        <CategorySection />
        <ProductBox />
        <LineSection title="Trending T-Shirt" />
        <FeatureProduct />
        <HeroSection2 />
        <Collection />
        <HeroSection3 />
        <OfferCollection />
        <ProductPolicy />
        <SubscribeInputBox />
      </div>

      <Footer />
    </>
  );
}

export default App;
