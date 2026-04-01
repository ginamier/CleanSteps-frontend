import "./Navigation.css";
import { useState, useEffect } from "react";
import { FaPlus } from "react-icons/fa";
import { FaSignOutAlt } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { FaRegCheckCircle } from "react-icons/fa";
import { FaRegCalendarCheck } from "react-icons/fa6";
import {useNavigate} from "react-router-dom";





function Navigation() {
  const navigate= useNavigate();

  const [activeSection, setActiveSection]= useState('hero');

  useEffect(() => {
    const sections = ['hero', 'orders'];
    
    
    const observerOptions = {
      root: null,
      rootMargin: "-100px 0px -85% 0px",
      threshold: [0, 0.2] 
    };

    const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      console.log("Entrando a:", entry.target.id);
      setActiveSection(entry.target.id);
    }
  });
}, observerOptions);

    
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect(); 
  }, []);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" }); 
    }
  };


return (
    <aside className="navigation">
      <div className="navigation__floating-pill">
        <div className="navigation__icons-container">
          
         
          <button 
            className={`navigation__icon-button ${activeSection === 'hero' ? 'navigation__icon-button--active' : ''}`}
            onClick={() => scrollToSection('hero')} 
            data-tooltip="Nueva Nota"
          >
            <FaPlus size={25}/>
          </button>
          
          
          <button 
            className={`navigation__icon-button ${activeSection === 'orders' ? 'navigation__icon-button--active' : ''}`}
            onClick={() => scrollToSection('orders')} 
            data-tooltip="Órdenes de hoy"
          >
            <FaRegCalendarCheck size={28}/>
          </button>

          
          {/*<button 
            className={`navigation__icon-button ${activeSection === 'about' ? 'navigation__icon-button--active' : ''}`} 
            onClick={() => scrollToSection('about')} 
            data-tooltip="About"
          >
            <FaSignOutAlt size={32} />
          </button> */}

        </div>
      </div>
    </aside>
  );
}
export default Navigation;

