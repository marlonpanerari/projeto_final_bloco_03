import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import type Produto from "../../models/Produto"
import { buscar, deletar } from "../../services/Service"

function DeleteProduto() {
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()
    const [produto, setProduto] = useState<Produto>({
        id: 0, nome: "", descricao: "", categoria: { id: 0, nome: "" }
    })

    async function buscarPorId(id: string) {
        await buscar(`/produtos/${id}`, setProduto)
    }

    useEffect(() => {
        if (id) buscarPorId(id)
    }, [id])

    async function handleDeletar() {
        await deletar(`/produtos/${id}`)
        navigate("/produtos")
    }

    return (
        <div className="flex justify-center">
            <div className="w-full max-w-md px-8 py-10 text-center">
                <h2 className="text-2xl font-medium mb-2">Coletar produto</h2>
                <p className="text-gray-500 text-sm mb-6">
                    Tem certeza que deseja coletar este produto <strong>{produto.nome}</strong>?
                </p>
                <div className="flex justify-center gap-3">
                    <button
                        onClick={() => navigate("/produtos")}
                        className="bg-[#E1F5EE] text-[#0F6E56] px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer"
                    >
                        Não preciso agora
                    </button>
                    <button
                        onClick={handleDeletar}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer"
                    >
                        Sim!
                    </button>
                </div>
            </div>
        </div>
    )
}

export default DeleteProduto