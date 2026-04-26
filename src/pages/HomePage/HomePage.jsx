import SectionHero from "../../pages/HomePage/components/SectionHero/SectionHero";
import SectionOrders from "../../features/orders/components/SectionOrders/SectionOrders";
import About from "../../components/commons/About/About";

function HomePage({ weatherData, onOpen, todaysOrders, onOrderClick }) {
  return (
    <>
      <SectionHero weather={weatherData} onOpen={onOpen} />
      <SectionOrders orders={todaysOrders} onOrderClick={onOrderClick} />
      <About />
    </>
  );
}

export default HomePage;
