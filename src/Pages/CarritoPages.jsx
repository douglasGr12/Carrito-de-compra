import { useContext } from "react"
import { CarritoContext } from "../Context/CarritoContext"

export const CarritoPages = () => {
    const { listaCompra, agregarCompra, aumentarCompra, disminuirCompra, eliminarCompra } =
        useContext(CarritoContext)
    const calcularTotal = () =>{
        return listaCompra.reduce((total,item) => total +item.price * item.cantidad, 0).toFixed(2)
    }
    const handleImpresion = () =>{
        print()
    }
    return (
        <>
            <table class="table">
                <thead>
                    <tr>
                        <th scope="col">nombre: </th>
                        <th scope="col">Precio: </th>
                        <th scope="col">Cantidad: </th>
                        <th scope="col">eliminar </th>
                    </tr>
                </thead>
                <tbody>
                    {
                        listaCompra.map(item => {
                            return (
                                <tr key={item.id}>
                                    <th>{item.title}</th>
                                    <td>{item.price}</td>
                                    <td>
                                        <button className="btn btn-ouline-primary" onClick={() => disminuirCompra(item.id)}>-</button>
                                        <button className="btn btn-primary">{item.cantidad}</button>
                                        <button className="btn btn-ouline-primary" onClick={() => aumentarCompra(item.id)}>+ </button>
                                    </td>
                                    <td> <button
                                        type="button"
                                        className="btn btn-danger"
                                        onClick={() => eliminarCompra(item.id)}
                                    >eliminar
                                    </button></td>
                                </tr>
                            )
                        })}
                </tbody>
                <th>
                    <b>total: </b>
                </th>
                <td></td>
                <td></td>
                <td>${calcularTotal()}</td>
            </table>
            <div className="d-grid gap-2">
                <button className="btn btn-primary"
                onClick={handleImpresion}
                disabled={listaCompra<1}>Agregar
                </button>
            </div>
        </>
    )
}
