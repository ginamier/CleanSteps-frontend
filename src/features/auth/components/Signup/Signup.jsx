import { useState } from "react";
import { Link } from "react-router-dom";
import "../Login/Login.css";

const Register = ({ handleRegistration }) => {
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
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

    if (!formData.name.trim()) {
      newErrors.name = "El nombre es obligatorio";
    }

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
      handleRegistration(formData.name, formData.email, formData.password);
    }
  };

  return (
    <div className="auth">
      <form className="auth__form" onSubmit={handleSubmit} noValidate>
        <h2 className="auth__title">Regístrate</h2>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="auth__input"
          placeholder="Correo electrónico"
          autoComplete="email"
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
          autoComplete="new-password"
          required
        />
        {errors.password && (
          <span className="auth__error">{errors.password}</span>
        )}

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="auth__input"
          placeholder="Nombre"
          required
        />
        {errors.name && <span className="auth__error">{errors.name}</span>}

        <button type="submit" className="auth__button">
          {" "}
          Regístrate{" "}
        </button>
        <Link to="/signin" className="auth__link">
          ¿Ya eres miembro? Inicia sesión aquí
        </Link>
      </form>
    </div>
  );
};

export default Register;
