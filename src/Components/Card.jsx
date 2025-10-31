import { useState } from "react"
import '../styles/Card.css'

export const Card = ({ imagen, title, description, price, handleAgregar,
    handleQuitar, handleAumentar, handleDisminuir
}) => {
    const [added, setAdded] = useState(false)
    const clickAgregar = () => {
        handleAgregar()
        setAdded(true)
    }
    const clickQuitar = () => {
        handleQuitar()
        setAdded(false)
    }
    return (
        <div className="tarjeta">
            <img src={imagen} alt={title} className="tarjeta-imagen" />
            <div className="tarjeta-contenido">
                <h3 className="tarjeta-titulo">{title}</h3>
                <p className="descripcion">{description}</p>
                <p className="tarjeta-precio">{price}</p>
                {added
                    ? <button
                        type="button"
                        className="boton-quitar"
                        onClick={clickQuitar}>
                        quitar del carrito
                    </button>
                    : <button
                        type="button"
                        className="boton-agregar"
                        onClick={clickAgregar}>
                        agregar al carrito
                    </button>
                }
            </div>
        </div>
    )
}
