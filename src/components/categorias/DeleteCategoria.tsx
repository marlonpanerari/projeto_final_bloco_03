import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import type Categoria from "../../models/Categoria"
import { buscar, deletar } from "../../services/Service"

function DeleteCategoria() {
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()
    const [categoria, setCategoria] = useState<Categoria>({ id: 0, nome: "" })

    async function buscarPorId(id: string) {
        await buscar(`/categorias/${id}`, setCategoria)
    }

    useEffect(() => {
        if (id) buscarPorId(id)
    }, [id])

    async function handleDeletar() {
        await deletar(`/categorias/${id}`)
        navigate("/categorias")
    }

    return (
        <div className="flex justify-center">
            <div className="w-full max-w-md px-8 py-10 text-center">
                <h2 className="text-2xl font-medium mb-2">Deletar categoria</h2>
                <p className="text-gray-500 text-sm mb-6">
                    Tem certeza que deseja deletar a categoria <strong>{categoria.nome}</strong>?
                </p>
                <div className="flex justify-center gap-3">
                    <button
                        onClick={() => navigate("/categorias")}
                        className="bg-[#E1F5EE] text-[#0F6E56] px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={handleDeletar}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer"
                    >
                        Confirmar
                    </button>
                </div>
            </div>
        </div>
    )
}

export default DeleteCategoria;