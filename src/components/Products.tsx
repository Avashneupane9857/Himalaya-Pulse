import { healifera, p2, segavira } from "../assets";
import { styles } from "../styles";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useLocation } from "react-router-dom";
import { useMemo } from "react";

// Type definitions
interface Product {
  title: string;
  content: string;
  img: string;
}

const products: Product[] = [
  {
    title: "Himalaya Pulse - HEALIFERA",
    content:
      "Healifera is an organic mix of beneficial plants, mainly Moringa leaves powder, rich in vitamins, minerals, amino acids, and antioxidants. It helps fight inflammation, lower blood sugar and cholesterol. Known as a Super Food it offers many health benefits. Stevia, a natural sweetener, is added for taste. Healifera is derived from Moringa Oleifera.",
    img: healifera,
  },
  {
    title: "Himalaya Pulse - Shilajit",
    content:
      "Shilajit is a naturally found organic mineral compound found in the Himalayan Ranges of Nepal, India, Afghanistan and elsewhere. Himalaya Pulse - Shilajit is naturally sourced from the mountainous regions of Nepal and is thoroughly processed for consumption with lab reports from ISO Certified Laboratory and Research Centre. Shilajit has many beneficial factors such as aging, heart health, energy boost, boosts testosterone, supports fertility etc.",
    img: p2,
  },
  {
    title: "Himalaya Pulse - SEGAVIRA",
    content:
      "Segavira brings together a carefully selected blend of botanical extracts, essential nutrients and refreshing ingredients in a convenient effervescent drops designed to complement your daily wellness routine. Rich in antioxidants and plant based nutrients, with essential vitamins B6 & 12. More than just a daily drink, it represents a moment of freshness and renewal with its naturally vibrant profile and cooling sensation. Your daily morning drop for a fresh, refreshing start to the day.",
    img: segavira,
  },
];

const Products: React.FC = () => {
  const location = useLocation();

  // Memoize the product index parsing
  const productIndex = useMemo(() => {
    const queryParams = new URLSearchParams(location.search);
    const index = parseInt(queryParams.get("i") || "0");
    return isNaN(index) ? 0 : Math.max(0, Math.min(index, products.length - 1));
  }, [location.search]);

  const currentProduct = products[productIndex];

  // Early return if product doesn't exist
  if (!currentProduct) {
    return (
      <div className="flex flex-col h-auto sm:h-[100vh] overflow-y-hidden justify-between">
        <Navbar isHome={false} />
        <div className="flex items-center justify-center flex-1">
          <p className="text-primary text-lg">Product not found</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-auto sm:h-[100vh] overflow-y-hidden justify-between">
      <Navbar isHome={false} />
      <div
        id="products"
        className={`${styles.paddingX} py-2 pb-8 sm:pb-2 w-full h-auto flex flex-col gap-2`}
      >
        <motion.h1
          variants={textVariant(0.2)}
          className={`${styles.sectionHeadText} h-[20%] text-primary font-semibold ml-4`}
        >
          {currentProduct.title}
        </motion.h1>

        <motion.div
          variants={fadeIn("right", "spring", 0.7, 0.5)}
          className="w-full flex sm:h-[40vh] flex-col sm:flex-row gap-4 sm:gap-0 sm:justify-around items-center"
        >
          <div className="w-[80%] sm:w-[50%] h-[90%]">
            <img
              className="w-full h-full object-contain"
              src={currentProduct.img}
              alt={`${currentProduct.title} product`}
              loading="lazy"
            />
          </div>

          <div className="w-[80%] sm:w-[57%]">
            <p className="text-primary sm:leading-loose sm:tracking-wider">
              {currentProduct.content}
            </p>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default SectionWrapper(Products);
