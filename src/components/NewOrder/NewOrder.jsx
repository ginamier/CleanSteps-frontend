import "./NewOrder.css";
import { FaPlus } from "react-icons/fa";



function NewOrder({onOpen}){
    return (
        <section className="new-order__container" onClick={onOpen}>
            <div className="new-order__card" >
                <h2>Nueva Nota</h2>
                <div className="new-order__icon-circle">
                    <FaPlus size={30} /> 
                </div>
            </div>

        </section>
    )
}

export default NewOrder;