function Navbar() {
    return (
        <div className="w-full flex justify-center bg-white border-b border-gray-200">
            <div className="w-full max-w-7xl flex justify-between items-center px-8 h-16">

                <span className="text-lg font-medium text-[#1D9E75]">
                    💊 Farmácia Compartilhada
                </span>

                <div className="flex items-center gap-6 text-sm text-gray-600">

                    <div className="relative group">
                        <span className="cursor-pointer flex items-center gap-1">
                            Categorias ▾
                        </span>
                        <div className="hidden group-hover:flex flex-col absolute top-full left-0 mt-2 min-w-45 bg-white border border-gray-200 rounded-lg overflow-hidden z-50 shadow-md">
                            {["Medicamentos", "Suplementos", "Higiene Pessoal"].map(cat => (
                                <span key={cat} className="px-4 py-2.5 text-xs text-gray-700 cursor-pointer hover:bg-[#E1F5EE]">
                                    {cat}
                                </span>
                            ))}
                        </div>
                    </div>

                    <button className="bg-[#1D9E75] text-white px-4 py-2 rounded-lg font-medium text-sm cursor-pointer border-none">
                        🤝 Começar doação
                    </button>

                </div>
            </div>
        </div>
    )
}

export default Navbar