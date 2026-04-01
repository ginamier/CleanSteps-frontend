import "./ModalWithForm.css";
import { IoClose } from "react-icons/io5"; 
import logo from "../../images/logoblancoynegroHORIZONTAL.png"
import React, {useEffect, useState} from "react";


function ModalWithForm({onClose, isOpen}) {
    

    const [mostrarExito, setMostrarExito]= useState(false);

    useEffect(() => {
        if (!isOpen) return; 

        const handleEscClose = (e) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleEscClose);
        return () => document.removeEventListener("keydown", handleEscClose);
    }, [isOpen, onClose]);

    
    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    const alEnviar= (e) =>{
        e.preventDefault();

        setMostrarExito(true);

        setTimeout(()=>{
            setMostrarExito(false);
            if (onClose) onClose();
        }, 3000);
    };

    

    const[numFilas, setnumFilas]=useState(4);
    const agregarFila= ()=> setnumFilas(numFilas +1);
    const filasParaDibujar = Array.from(Array(numFilas).keys());

    const hoy = new Date(); 
    const fechaHoyFormateada = hoy.toLocaleDateString('es-MX', {
        day: '2-digit',
        month: '2-digit',
        year: '2-digit',
    });

    

    

  return (
    <div className={`modal ${isOpen ? "modal_opened" : ""}`} onClick={handleOverlayClick}>
        <div className="modal__container">
            <button type="button" className="modal__close-button" onClick={onClose}> <IoClose size={30}/> </button>
            <div className="modal__header">
                <h2 className="modal__title">Nota</h2>
                <h2 className="modal__date-today">{fechaHoyFormateada}</h2>
                <img src={logo} alt="Clean Steps Logo" className="modal__logo"/>
                
            </div>

            <form className="modal__form" onSubmit={alEnviar}>
            <div className="modal__customer-data">
                <div className="modal__group">
                    <label>Nombre: <input type="text" className="modal__input-line" required/></label>
                    <label>Teléfono: <input type="tel" className="modal__input-line" required/></label>
                </div>

                <div className="modal__group">
              <label>Entrega: <input type="date" className="modal__input-line" required/></label>
              <label>Entrega Gamuza: <input type="date" className="modal__input-line" /></label>
            </div>
            </div>
            

            <div className="modal__table">
                <div className="modal__table-head">
                    <span>ID</span>
                    <span>Marca, colores, material</span>
                    <span>Precio</span>
                </div>
                {filasParaDibujar.map((n)=>(
                <div key={n} className="modal__table-row">
                    <input type="text" placeholder="00B" className="modal__cell modal__cell--id" aria-label="ID del calzado" />
                     <input type="text" placeholder="Nike blanco y negro tela" className="modal__cell modal__cell--brand" aria-label="Descripción del Calzado" />
                     <input type="number" placeholder="$0.00" className="modal__cell modal__cell--price" aria-label="Precio del Servicio" />
                </div>
                ))}
                <button type="button" onClick={agregarFila} className="modal__btn-add">
                    +
                </button>
            </div>

            <div className="modal__summary-container">
                <div className="modal__summary-row">
                    <span>TOTAL:</span>
                     <input type="text" placeholder="$0.00" className="modal__input--summary" aria-label="Total"/>
                </div>
    
                 <div className="modal__summary-row">
                     <span>PRIMER PAGO:</span>
                    <input type="text" placeholder="$0.00" className="modal__input--summary" aria-label="Primer pago"/>
                </div>

                 <div className="modal__summary-row modal__summary-row--final">
                     <span>SEGUNDO PAGO:</span>
                    <input type="text" placeholder="$0.00" className="modal__input--summary" aria-label="Segundo pago" />
                 </div>
            </div>

            <div className="modal__button-container">
                <button type="submit" className="modal__submit-btn">
                 Generar Nota
                </button>
            </div>

            {mostrarExito && (
              <div className="modal__mensaje-exito">
                ¡Nota de Clean Steps guardada! ✨
              </div>
            )}

            </form>





        </div>
    </div>
  );
}

export default ModalWithForm;