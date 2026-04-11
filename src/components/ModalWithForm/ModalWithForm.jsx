import "./ModalWithForm.css";
import { IoClose } from "react-icons/io5"; 
import logo from "../../images/logoblancoynegroHORIZONTAL.png"
import React, {useEffect, useState} from "react";


function ModalWithForm({onClose, isOpen, onCreateOrder}) {
    const [name, setName]= useState("");
    const [phone, setPhone]= useState("");
    const [entrega, setEntrega]= useState("");
    const [entregaGamuza, setEntregaGamuza]= useState("");
    const [items, setItems]= useState([
        {idCalzado: "", descripcion: "", precio: ""}
    ]);
    const [primerPago, setPrimerPago]= useState("");
    const [segundoPago, setSegundoPago]= useState("");

    const [errorServidor, setErrorServidor]= useState(false)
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
        setErrorServidor(false);

        const orderData = {
            clientName: name,
            clientPhone: phone,
            items: items,
            status: "recibido",
            totalAmount: totalCalculado,
            amountPaid: primerPago || 0,
            secondPayment: segundoPago || 0,
            deliveryDate: entrega,
            deliveryDateSuede: entregaGamuza
        };

        onCreateOrder(orderData)
        .then(()=>{
            setMostrarExito(true);
            setTimeout(()=>{
            setMostrarExito(false);
            if (onClose) onClose();
        }, 2000);
        })
        .catch(()=>{
            setErrorServidor(true);
        })
    };

    const manejarCambioItem = (index, campo, valor)=>{
        const nuevosItems = [...items];
        nuevosItems[index][campo]=valor;
        setItems(nuevosItems);
    };

    const agregarFila= ()=> {
        setItems([...items, {idCalzado:"", descripcion: "", precio:""}]);
    }



    const hoy = new Date(); 
    const fechaHoyFormateada = hoy.toLocaleDateString('es-MX', {
        day: '2-digit',
        month: '2-digit',
        year: '2-digit',
    });

    const calcularTotal = ()=>{
        return items.reduce((acc, item)=>{
            const precio = parseFloat(item.precio) || 0;
            return acc + precio;
        }, 0)
    }

    const totalCalculado = calcularTotal();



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
                    <label>Nombre: <input type="text" className="modal__input-line" value={name} onChange= {(e)=> setName(e.target.value)} required/></label>
                    <label>Teléfono: <input type="tel" className="modal__input-line" value={phone} onChange={(e)=> setPhone(e.target.value)} required/></label>
                </div>

                <div className="modal__group">
              <label>Entrega: <input type="date" className="modal__input-line" value={entrega} onChange= {(e)=> setEntrega(e.target.value)} required/></label>
              <label>Entrega Gamuza: <input type="date" className="modal__input-line" value={entregaGamuza} onChange= {(e)=> setEntregaGamuza(e.target.value)} /></label>
            </div>
            </div>
            

            <div className="modal__table">
                <div className="modal__table-head">
                    <span>ID</span>
                    <span>Marca, colores, material</span>
                    <span>Precio</span>
                </div>
                {items.map((item, n)=>(
                <div key={n} className="modal__table-row">
                    <input type="text" placeholder="00B" className="modal__cell modal__cell--id" value={item.idCalzado} onChange={(e)=> manejarCambioItem(n, "idCalzado", e.target.value)} aria-label="ID del calzado" required/>
                     <input type="text" placeholder="Nike blanco y negro tela" className="modal__cell modal__cell--brand" value={item.descripcion} onChange={(e)=> manejarCambioItem(n, "descripcion", e.target.value)} aria-label="Descripción del Calzado" required/>
                     <input type="number" placeholder="$0.00" className="modal__cell modal__cell--price"value={item.precio} onChange= {(e)=> manejarCambioItem(n, "precio", e.target.value )}aria-label="Precio del Servicio" required/>
                </div>
                ))}
                <button type="button" onClick={agregarFila} className="modal__btn-add">
                    +
                </button>
            </div>

            <div className="modal__summary-container">
                <div className="modal__summary-row">
                    <span>TOTAL:</span>
                     <input type="text" placeholder="$0.00" className="modal__input--summary" value={`$${totalCalculado}`} readOnly aria-label="Total"/>
                </div>
    
                 <div className="modal__summary-row">
                     <span>PRIMER PAGO:</span>
                    <input type="text" placeholder="$0.00" className="modal__input--summary" value={primerPago} onChange={(e)=> setPrimerPago(e.target.value)} aria-label="Primer pago"/>
                </div>

                 <div className="modal__summary-row modal__summary-row--final">
                     <span>SEGUNDO PAGO:</span>
                    <input type="text" placeholder="$0.00" className="modal__input--summary"value={segundoPago} onChange={(e)=> setSegundoPago(e.target.value)} aria-label="Segundo pago" />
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

            {errorServidor && (
                <div className="modal__mensaje-error" style={{ color: "red", marginTop: "10px", textAlign: "center" }}>
                    Hubo un error al guardar. Revisa los datos e intenta de nuevo. ❌
                </div>
            )}

            </form>





        </div>
    </div>
  );
}

export default ModalWithForm;