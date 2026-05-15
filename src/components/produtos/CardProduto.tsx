import { Link } from "react-router-dom"
import type Produto from "../../models/Produto"

interface CardProdutoProps {
    produto: Produto
}

function CardProduto({ produto }: CardProdutoProps) {
    return (
        <div className="flex flex-col gap-3 bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="text-lg font-medium text-gray-800">{produto.nome}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{produto.descricao}</p>
            <span className="text-xs text-gray-400">
                Categoria: {produto.categoria?.nome}
            </span>
            <div className="flex gap-2 mt-1">
                <Link to={`/produtos/editar/${produto.id}`}>
                    <button className="bg-[#1D9E75] text-white px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer">
                        Editar
                    </button>
                </Link>
                <Link to={`/produtos/deletar/${produto.id}`}>
                    <button className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer">
                        Coletar
                    </button>
                </Link>
            </div>
        </div>
    )
}

export default CardProduto