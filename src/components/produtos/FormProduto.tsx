import { type ChangeEvent, useEffect, useState } from "react"
import { useNavigate, useParams, useSearchParams } from "react-router-dom"
import type Produto from "../../models/Produto"
import type Categoria from "../../models/Categoria"
import { buscar, cadastrar, atualizar } from "../../services/Service"

function FormProduto() {
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()
    const [searchParams] = useSearchParams()
    const categoriaId = searchParams.get("categoria")
    const isEdicao = id !== undefined

    const [categoria, setCategoria] = useState<Categoria>({ id: 0, nome: "" })
    const [produto, setProduto] = useState<Produto>({
        id: 0, nome: "", descricao: "", categoria: { id: 0, nome: "" }
    })

    async function buscarPorId(id: string) {
        await buscar(`/produtos/${id}`, setProduto)
    }

    async function buscarCategoria(id: string) {
        await buscar(`/categorias/${id}`, setCategoria)
    }

    useEffect(() => {
        if (categoriaId) buscarCategoria(categoriaId)
        if (isEdicao) buscarPorId(id)
    }, [id])

    useEffect(() => {
        if (categoria.id !== 0)
            setProduto(prev => ({ ...prev, categoria }))
    }, [categoria])

    function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setProduto({ ...produto, [e.target.name]: e.target.value })
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        const payload = { ...produto, preco: 1, categoria: { id: produto.categoria.id } }
        if (isEdicao) {
            await atualizar("/produtos", payload, setProduto)
        } else {
            await cadastrar("/produtos", payload, setProduto)
        }
        navigate(`/produtos?categoria=${produto.categoria.id}`)
    }

    return (
        <div className="flex justify-center">
            <div className="w-full max-w-md px-8 py-10">
                <h2 className="text-2xl font-medium mb-6">
                    {isEdicao ? "Editar produto" : "Novo produto"}
                </h2>
                <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-1">
                        <label className="text-sm text-gray-600">Nome</label>
                        <input
                            type="text"
                            name="nome"
                            value={produto.nome}
                            onChange={handleChange}
                            placeholder="Nome do produto"
                            className="border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#1D9E75]"
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-sm text-gray-600">Descrição</label>
                        <textarea
                            name="descricao"
                            value={produto.descricao}
                            onChange={handleChange}
                            placeholder="Descrição do produto"
                            rows={3}
                            className="border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#1D9E75] resize-none"
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-sm text-gray-600">Categoria</label>
                        <input
                            type="text"
                            value={categoria.nome}
                            disabled
                            className="border border-gray-200 rounded-lg px-4 py-2 text-sm bg-gray-50 text-gray-400 cursor-not-allowed"
                        />
                    </div>
                    <button
                        type="submit"
                        className="bg-[#1D9E75] text-white px-4 py-2.5 rounded-lg text-sm font-medium border-none cursor-pointer"
                    >
                        {isEdicao ? "Atualizar" : "Cadastrar"}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default FormProduto