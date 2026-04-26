import selfie from "../../../images/selfie.JPG";
import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <div className="about__container">
        <img src={selfie} alt="Georgina Mier" className="about__image" />
        <div className="about__content">
          <h2 className="about__title">Georgina Mier</h2>
          <p className="about__subtitle">Web Developer & Visual Artist</p>
          <div className="about__text">
            <p>
              Soy una desarrolladora basada en la Ciudad de México con un ojo
              crítico para el diseño. Mi transición del arte visual al código
              nació del deseo de construir experiencias digitales que sean tan
              funcionales como hermosas.
            </p>
            <p>
              Actualmente opero mi propio negocio, Clean Steps, mientras termino
              mi formación profesional en desarrollo web. Me especializo en
              crear interfaces limpias y efectos visuales modernos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
