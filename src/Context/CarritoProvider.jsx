import { useReducer } from "react"
import { CarritoContext } from "./CarritoContext"

const initialState = []

const comprasReducer = (state = initialState, action = {}) => {
  switch (action.type) {
    case '[CARRITO] agregar compra':
      return [...state, action.payload]
    case '[CARRITO] aumentar cantidad':
      return state.map(item =>{
        const cant = item.cantidad + 1
        if (item.id == action.payload) return {...item, cantidad: cant}
        return item
      })
    case '[CARRITO] disminuir cantidad':
      return state.map(item =>{
        const cant = item.cantidad - 1
        if (item.id == action.payload && item.cantidad > 1) return {...item, cantidad: cant}
        return item 
      })
      break;
    case '[CARRITO] eliminar compra':
      return state.filter(compra => compra.id !== action.payload)
    default:
      return state;
  }
}

export const CarritoProvider = ({ children }) => {
  const [listaCompra, dispatch] = useReducer(comprasReducer, initialState)

  const agregarCompra = (compra) => {
    compra.cantidad=1
    const action = {
      type: '[CARRITO] agregar compra',
      payload: compra
    }
    dispatch(action)
  }
  const aumentarCompra = (id) => {
    const action = {
      type: '[CARRITO] aumentar cantidad',
      payload: id
    }
    dispatch(action)
  }
  const disminuirCompra = (id) => {
    const action = {
      type: '[CARRITO] disminuir cantidad',
      payload: id
    }
    dispatch(action)
  }
  const eliminarCompra = (id) => {
    const action = {
      type: '[CARRITO] eliminar compra',
      payload: id
    }
    dispatch(action)
  }

  return (
    <CarritoContext.Provider value={{ listaCompra, agregarCompra, aumentarCompra, disminuirCompra, eliminarCompra }}>
      {children}
    </CarritoContext.Provider>
  )
}
