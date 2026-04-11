import "./NewOrder.css";
import { FaPlus } from "react-icons/fa";

const glassStyle = {
  backdropFilter: 'blur(15px) saturate(150%)',
  WebkitBackdropFilter: 'blur(15px) saturate(150%)',
  backgroundColor: 'rgba(255, 255, 255, 0.3)',
}; 


function NewOrder({onOpen}){
    return (
        <section className="new-order__container" onClick={onOpen}>
            <div className="new-order__card" style={glassStyle}>
                <h2>Nueva Nota</h2>
                <div className="new-order__icon-circle">
                    <FaPlus size={30} /> 
                </div>
            </div>

        </section>
    )
}

export default NewOrder;