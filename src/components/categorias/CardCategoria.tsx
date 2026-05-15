import { Link } from "react-router-dom"
import type Categoria from "../../models/Categoria"

interface CardCategoriaProps {
    categoria: Categoria
}

function CardCategoria({ categoria }: CardCategoriaProps) {
    return (
        <div className="flex flex-col gap-4 bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="text-lg font-medium text-gray-800">{categoria.nome}</h3>
            <div className="flex gap-2">
                <Link to={`/produtos/novo?categoria=${categoria.id}`}>
                    <button className="bg-[#E1F5EE] text-[#0F6E56] px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer">
                        Adicionar produtos
                    </button>
                </Link>
                <Link to={`/categorias/editar/${categoria.id}`}>
                    <button className="bg-[#1D9E75] text-white px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer">
                        Editar
                    </button>
                </Link>
                <Link to={`/categorias/deletar/${categoria.id}`}>
                    <button className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer">
                        Deletar
                    </button>
                </Link>
            </div>
        </div>
    )
}

export default CardCategoria