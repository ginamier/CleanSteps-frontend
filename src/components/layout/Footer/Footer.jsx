import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        <p className="footer__copyright">
          © {currentYear} Clean Steps por Georgina Mier
        </p>
        <div className="footer__links">
          <span className="footer__tagline">Desarrollado con ❤️ en CDMX</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
