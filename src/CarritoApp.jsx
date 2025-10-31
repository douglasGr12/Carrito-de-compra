import { Navigate, Route, Routes } from "react-router-dom"
import { Navbar } from "./Components/Navbar"
import { CompraPages } from "./Pages/CompraPages"
import { CarritoPages } from "./Pages/CarritoPages"
import { ProductoProvider } from "./Context/ProductoProvider"
import { CarritoProvider } from "./Context/CarritoProvider"
export const CarritoApp = () => {
  return (
    <ProductoProvider>
      <CarritoProvider>
        <Navbar></Navbar>
        <div className="container">
          <Routes>
            <Route path="/" element={<CompraPages></CompraPages>}></Route>
            <Route path="/carrito" element={<CarritoPages></CarritoPages>}></Route>
            <Route path="/*" element={<Navigate to="/"></Navigate>}></Route>
          </Routes>
        </div>
      </CarritoProvider>
    </ProductoProvider>
  )
}
