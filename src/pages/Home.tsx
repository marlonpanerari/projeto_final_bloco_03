import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="flex justify-center">
            <div className="grid grid-cols-2 gap-8 items-center px-8 py-10 w-full max-w-7xl">

                <div className="flex flex-col items-center text-center">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F6E56] bg-[#E1F5EE] rounded-full px-3 py-1 mb-5">
                        🛡️ Farmácia Compartilhada
                    </span>

                    <h1 className="text-[2.4rem] leading-tight mb-3">
                        Doe o que sobra.<br />
                        <em className="text-[#1D9E75]">Salve quem precisa.</em>
                    </h1>

                    <p className="text-sm leading-relaxed text-gray-500 mb-6 max-w-135">
                        Doe seus medicamentos parados para que outra pessoa possa sobreviver.
                    </p>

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

                <div className="flex justify-center">
                    <div className="w-65 h-65 rounded-full bg-[#E1F5EE] flex items-center justify-center text-[110px]">
                        💊
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Home;