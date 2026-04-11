import {useState} from "react";
import {Link} from "react-router-dom";
import "../Login/Login.css"

const Register = ({handleRegistration})=>{
    const [formData, setFormData]= useState ({
        name:"",
        email:"",
        password:"",
    });

    const handleChange = (e) => {
     const { name, value } = e.target;
     setFormData({
      ...formData,
     [name]: value,
     });
    };

    const handleSubmit= (e)=> {
        e.preventDefault();
        handleRegistration(formData.name, formData.email, formData.password);
    }

return(
    <div className="auth">
        <form className="auth__form" onSubmit={handleSubmit} noValidate>
            <h2 className="auth__title">Regístrate</h2>
            <input
            type= "email"
            name= "email"
            value= {formData.email}
            onChange= {handleChange}
            className= "auth__input"
            placeholder= "Correo electrónico"
            autoComplete="email"
            required
            />

            <input
            type= "password"
            name= "password"
            value= {formData.password}
            onChange= {handleChange}
            className= "auth__input"
            placeholder= "Contraseña"
            autoComplete="password"
            required
            />
            
             <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="auth__input"
          placeholder="Nombre"
          required
        />

            <button type="submit" className="auth__button"> Regístrate </button>
            <Link to="/signin" className="auth__link">¿Ya eres miembro? Inicia sesión aquí</Link>
        </form>
    </div>
)
}

export default Register