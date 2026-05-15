import Home from './pages/home/Home'
import Footer from './components/footer/Footer'
import Navbar from './components/navbar/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ListaCategorias from './components/categorias/ListaCategorias'
import FormCategoria from './components/categorias/FormCategoria'
import DeleteCategoria from './components/categorias/DeleteCategoria'
import ListaProdutos from './components/produtos/ListaProdutos'
import FormProduto from './components/produtos/FormProduto'
import DeleteProduto from './components/produtos/DeleteProduto'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categorias" element={<ListaCategorias />} />
          <Route path="/categorias/nova" element={<FormCategoria />} />
          <Route path="/categorias/editar/:id" element={<FormCategoria />} />
          <Route path="/categorias/deletar/:id" element={<DeleteCategoria />} />
          <Route path="/produtos" element={<ListaProdutos />} />
          <Route path="/produtos/novo" element={<FormProduto />} />
          <Route path="/produtos/editar/:id" element={<FormProduto />} />
          <Route path="/produtos/deletar/:id" element={<DeleteProduto />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App