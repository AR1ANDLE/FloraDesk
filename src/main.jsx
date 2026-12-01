import { createRoot } from "react-dom/client";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Seperator from "./components/InfoSeperator";
import Weather from "./components/Weather";
import ProductSection from "./components/Products";

import "./index.css";

createRoot(document.getElementById("root")).render(
  <>
    <Header></Header>
    <Hero></Hero>
    <Seperator></Seperator>
    <Weather></Weather>
    <ProductSection></ProductSection>
  </>,
);
