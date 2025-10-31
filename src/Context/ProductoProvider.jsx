import { productoContext } from "./ProductoContext"
import { useState, useEffect } from "react"
export const ProductoProvider  = ({ children }) => {

    const [productos, setProductos] = useState([])
    const fetchProducto = async () => {
        const response = await fetch('https://fakestoreapi.com/products')
        const data = await response.json()
        console.log(data)
        setProductos(data)
    }
    useEffect(() => {
        fetchProducto()
    }, [])

    return (

        <productoContext.Provider value={{productos}}>
            {children}
        </productoContext.Provider>
    )
}
