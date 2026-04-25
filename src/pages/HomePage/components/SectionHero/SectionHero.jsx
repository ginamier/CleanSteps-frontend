import Navigation from "../../../../components/layout/Navigation/Navigation";
import NewOrder from "../../../../features/orders/components/NewOrder/NewOrder";
import WeatherAndTime from "../WeatherAndTime/WeatherAndTime";
import "./SectionHero.css";

function SectionHero({ weather, onOpen }) {
  return (
    <section id="hero" className="section-hero">
      <div className="section-hero__elements">
        <Navigation />

        <div className="section-hero__cards">
          <NewOrder onOpen={onOpen} />
          <WeatherAndTime weather={weather} />
        </div>
      </div>
    </section>
  );
}

export default SectionHero;
