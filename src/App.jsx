import Header from "./components/Header";
import Hero from "./components/Hero";
import Seperator from "./components/InfoSeperator";
import Weather from "./components/Weather";
import ProductSection from "./components/Products";
import usePlants from "./services/fetch";

export default function App() {
  const { plants, setPlants, loading, error } = usePlants();

  return (
    <>
      <Header></Header>
      <Hero></Hero>
      <Seperator plants={plants} />
      <Weather></Weather>
      <ProductSection
        plants={plants}
        setPlants={setPlants}
        loading={loading}
        error={error}
      />
    </>
  );
}
