import {useState} from "react";
import {Link} from "react-router-dom";
import "../Login/Login.css"


const Login =({handleLogin})=>{
    const [formData, setFormData]= useState({
        email:"",
        password: "",

    })

    const handleChange= (e)=>{
        const {name, value}= e.target;
        setFormData({
            ...formData,
            [name]:value
        });
    }

    const handleSubmit= (e)=>{
        e.preventDefault();
        console.log("datos que se van a enviar:", formData);
        handleLogin(formData.email, formData.password)
    }

    return(
    <div className="auth">
        <form className="auth__form" onSubmit={handleSubmit} noValidate>
            <h2 className="auth__title">Inicia Sesión</h2>
            <input
            type= "email"
            name= "email"
            value= {formData.email}
            onChange= {handleChange}
            className= "auth__input"
            placeholder= "Correo electrónico"
            required
            />

            <input
            type= "password"
            name= "password"
            value= {formData.password}
            onChange= {handleChange}
            className= "auth__input"
            placeholder= "Contraseña"
            required
            />

            <button type="submit" className="auth__button"> Inicia Sesión </button>
            <Link to="/signup" className="auth__link">¿Aún no eres miembro? Regístrate aquí</Link>
        </form>
    </div>
)
}


export default Login;