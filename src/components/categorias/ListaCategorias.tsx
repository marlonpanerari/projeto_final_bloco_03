import { useEffect, useState } from "react"
import type Categoria from "../../models/Categoria"
import { buscar } from "../../services/Service"
import CardCategoria from "../../components/categorias/CardCategoria"
import { Link } from "react-router-dom"

function ListaCategorias() {
    const [categorias, setCategorias] = useState<Categoria[]>([])

    async function buscarCategorias() {
        await buscar("/categorias", setCategorias)
    }

    useEffect(() => {
        buscarCategorias()
    }, [])

    return (
        <div className="flex justify-center">
            <div className="w-full max-w-7xl px-8 py-10">

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-medium">Categorias de Produtos</h2>
                    <h3>Verifique se a categoria para cadastrar o seu produto já existe, se não cadastre uma categoria referente.</h3>
                    <Link to="/categorias/nova">
                        <button className="bg-[#1D9E75] text-white px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer">
                            + Nova categoria
                        </button>
                    </Link>
                </div>

                <div className="grid grid-cols-3 gap-6">
                    {categorias.map(categoria => (
                        <CardCategoria key={categoria.id} categoria={categoria} />
                    ))}
                </div>

            </div>
        </div>
    )
}

export default ListaCategorias