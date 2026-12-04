import Header from "./components/Header";
import Hero from "./components/Hero";
import Seperator from "./components/InfoSeperator";
import Weather from "./components/Weather";
import ProductSection from "./components/Products";
import Footer from "./components/Footer";
import usePlants from "./services/fetch";

export default function App() {
  const { plants, setPlants, loading, setLoading, error, getPlants } =
    usePlants();

  return (
    <>
      <Header></Header>
      <Hero></Hero>
      {!loading && <Seperator plants={plants} />}
      <Weather></Weather>
      {!loading && (
        <ProductSection
          plants={plants}
          setPlants={setPlants}
          getPlants={getPlants}
          loading={loading}
          setLoading={setLoading}
          error={error}
        />
      )}
      <Footer></Footer>
    </>
  );
}
