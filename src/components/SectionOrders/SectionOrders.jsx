import OrderCard from "../OrderCard/OrderCard.jsx";
import "./SectionOrders.css"
import {useNavigate} from "react-router-dom";
import React, {useState} from "react";
import {ENTREGAS_DE_HOY} from "../../utils/constants.jsx";

function SectionOrders(){
  const navigate= useNavigate();

  const [visibleCount, setVisibleCount]=useState(3);

  

const handleShowMore = () => {
    setVisibleCount((prevCount) => prevCount + 3);
  };

return(
<section id="orders" className="section-orders">
        <div className="section-orders__elements">
          <h2 className="section-orders__title"> Entregas de hoy</h2>
          
          <div className="section-orders__cards">
            {ENTREGAS_DE_HOY.slice(0, visibleCount).map((orden) => (
            <OrderCard key={orden.id} data={orden} />
          ))}
          </div>

          {visibleCount < ENTREGAS_DE_HOY.length && (
          <button 
            className="section-orders__show-more" 
            onClick={handleShowMore}
          
          >
            Ver más
          </button>
        )}

          <button className="section-orders__bttn" onClick={()=> navigate("/ordenes")} > Órdenes por entregar →</button>
        </div>



      </section>
)
}

export default SectionOrders;


