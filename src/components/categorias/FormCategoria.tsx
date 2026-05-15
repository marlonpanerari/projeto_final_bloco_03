import { type ChangeEvent, useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import type Categoria from "../../models/Categoria"
import { buscar, cadastrar, atualizar } from "../../services/Service"

function FormCategoria() {
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()
    const isEdicao = id !== undefined

    const [categoria, setCategoria] = useState<Categoria>({ id: 0, nome: "" })

    async function buscarPorId(id: string) {
        await buscar(`/categorias/${id}`, setCategoria)
    }

    useEffect(() => {
        if (isEdicao) buscarPorId(id)
    }, [id])

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({ ...categoria, [e.target.name]: e.target.value })
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (isEdicao) {
            await atualizar("/categorias", categoria, setCategoria)
        } else {
            await cadastrar("/categorias", categoria, setCategoria)
        }
        navigate("/categorias")
    }

    return (
        <div className="flex justify-center">
            <div className="w-full max-w-md px-8 py-10">
                <h2 className="text-2xl font-medium mb-6">
                    {isEdicao ? "Editar categoria" : "Nova categoria"}
                </h2>
                <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-1">
                        <label className="text-sm text-gray-600">Nome</label>
                        <input
                            type="text"
                            name="nome"
                            value={categoria.nome}
                            onChange={handleChange}
                            placeholder="Nome da categoria"
                            className="border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#1D9E75]"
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

export default FormCategoria