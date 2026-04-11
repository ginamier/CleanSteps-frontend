import React from 'react';
import { FiSearch, FiBell } from 'react-icons/fi'; // Necesitarás react-icons
import './Header.css';
import logo from "../../images/logoblancoynegroHORIZONTAL.png"
import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";

function Header({onSearchChange, searchValue, isLoggedIn, userData, onLogout}) {
const navigate= useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); 
    console.log("Buscando:", searchValue);
    if (searchValue && searchValue.trim() !== "") {
      navigate("/ordenes"); 
    }
  };
  
  return (
    
    <header className="header">

      <div className='header__container'>
      <div className="header__welcome">
        <h1>Hola, {userData.name}!👋</h1>
        <p>¡Qué gusto verte de nuevo!</p>
      </div>

      
      <form className="header__search" onSubmit={handleSubmit}>
        <FiSearch className="header__search-icon" />
        <input 
          type="text" 
          placeholder="Buscar clientes..." 
          className="header__search-input"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <input type="submit" style={{ display: 'none' }} />
      </form>

      <nav className="header__nav">
        {isLoggedIn ? (
          <div className="header__user-container">
            <button onClick={onLogout} className="header__logout-button">
              Cerrar Sesión
            </button>
          </div>
        ) : (
        
          <div className="header__auth-container">
            <Link to="/signup" className="header__link">Regístrate</Link>
            <Link to="/signin" className="header__link">Inicia Sesión</Link>
          </div>
        )}
      </nav>

     <img src={logo} alt="Logo Clean Steps" className="header__logo-image" />
</div>
    </header>
  );
}

export default Header;