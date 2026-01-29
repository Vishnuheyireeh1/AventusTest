import HeroSection from "../components/sections/HeroSection";
import ProductGrid from "../components/sections/ProductGrid";
import ProfileInfo from "../components/sections/ProfileInfo";

const componentMap = {
  hero: HeroSection,
  productGrid: ProductGrid,
  profileInfo: ProfileInfo,
};

const ComponentResolver = ({ section }) => {
  const Component = componentMap[section.type];
  return Component ? <Component {...section} /> : null;
};

export default ComponentResolver;
