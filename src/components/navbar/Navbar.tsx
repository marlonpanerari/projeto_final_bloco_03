import { Link } from "react-router-dom"

function Navbar() {
    return (
        <div className="w-full flex justify-center bg-white border-b border-gray-200">
            <div className="w-full max-w-7xl flex justify-between items-center px-8 h-16">

                <Link to="/" className="text-lg font-medium text-[#1D9E75] no-underline">
                    ❤️‍🩹 Farmácia Compartilhada
                </Link>

                <div className="flex items-center gap-6 text-sm text-gray-600">

                    <Link to="/produtos">
                        <button className="bg-[#E1F5EE] text-[#0F6E56] px-4 py-2 rounded-lg font-medium text-sm cursor-pointer border-none">
                            💊 Produtos disponíveis
                        </button>
                    </Link>

                    <Link to="/categorias">
                        <button className="bg-[#1D9E75] text-white px-4 py-2 rounded-lg font-medium text-sm cursor-pointer border-none">
                            🤝 Começar doação
                        </button>
                    </Link>

                </div>
            </div>
        </div>
    )
}

export default Navbar