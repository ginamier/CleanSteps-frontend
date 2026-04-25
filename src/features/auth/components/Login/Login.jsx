import { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

const Login = ({ handleLogin }) => {
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email) {
      newErrors.email = "El correo es obligatorio";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Formato de correo inválido";
    }

    if (!formData.password) {
      newErrors.password = "La contraseña es obligatoria";
    } else if (formData.password.length < 6) {
      newErrors.password = "Debe tener al menos 6 caracteres";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      handleLogin(formData.email, formData.password);
    }
  };

  return (
    <div className="auth">
      <form className="auth__form" onSubmit={handleSubmit} noValidate>
        <h2 className="auth__title">Inicia Sesión</h2>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="auth__input"
          placeholder="Correo electrónico"
          required
        />
        {errors.email && <span className="auth__error">{errors.email}</span>}

        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          className="auth__input"
          placeholder="Contraseña"
          required
        />
        {errors.password && (
          <span className="auth__error">{errors.password}</span>
        )}

        <button type="submit" className="auth__button">
          {" "}
          Inicia Sesión{" "}
        </button>
        <Link to="/signup" className="auth__link">
          ¿Aún no eres miembro? Regístrate aquí
        </Link>
      </form>
    </div>
  );
};

export default Login;
