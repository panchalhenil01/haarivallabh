import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./Pages/Home"
import About from "./Pages/about"
import Contact from "./Pages/Contact"
import ProductPage from "./Pages/Products"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/products" element={<ProductPage/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App