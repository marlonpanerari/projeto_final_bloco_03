import { useEffect, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import type Produto from "../../models/Produto"
import { buscar } from "../../services/Service"
import CardProduto from "../../components/produtos/CardProduto"

function ListaProdutos() {
    const [produtos, setProdutos] = useState<Produto[]>([])
    const [searchParams] = useSearchParams()
    const categoriaId = searchParams.get("categoria")

    async function buscarProdutos() {
        await buscar("/produtos", setProdutos)
    }

    useEffect(() => {
        buscarProdutos()
    }, [])

    const produtosFiltrados = categoriaId
        ? produtos.filter(p => p.categoria?.id === Number(categoriaId))
        : produtos

    return (
        <div className="flex justify-center">
            <div className="w-full max-w-7xl px-8 py-10">

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-medium">Produtos</h2>
                    {categoriaId && (
                        <Link to={`/produtos/novo?categoria=${categoriaId}`}>
                            <button className="bg-[#1D9E75] text-white px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer">
                                + Novo produto
                            </button>
                        </Link>
                    )}
                </div>

                <div className="grid grid-cols-3 gap-6">
                    {produtosFiltrados.map(produto => (
                        <CardProduto key={produto.id} produto={produto} />
                    ))}
                </div>

            </div>
        </div>
    )
}

export default ListaProdutos