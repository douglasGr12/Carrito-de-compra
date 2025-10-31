import { useContext} from "react"
import { Card } from "../Components/Card"
import { productoContext } from "../Context/ProductoContext"
import { CarritoContext } from "../Context/CarritoContext"

export const CompraPages = () => {
    const {productos} = useContext( productoContext)
    const { listaCompra, agregarCompra, aumentarCompra, disminuirCompra, eliminarCompra } = useContext(CarritoContext)
    const handleAgregar = (compra) => {
      agregarCompra(compra)
    }
    const handleQuitar = (id) => {
      eliminarCompra(id)
    }
    const handleAumentar = (id) => {
      
    }
    const handleDisminuir = (id) => {
      
    }

  return (
    <>
        <h1>Compras: </h1>
        <hr />
        {productos.map(producto =>(
        <Card
        key={producto.id}
        imagen={producto.image}
        title={producto.title}
        description={producto.description}
        price={producto.price}
        handleAgregar={() => handleAgregar(producto)}
        handleQuitar={() => handleQuitar(producto.id)}
        >
        </Card>
        ))}
    </>
  )
}
