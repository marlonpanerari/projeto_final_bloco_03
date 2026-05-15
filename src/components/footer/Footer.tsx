import { FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react"

function Footer() {
    const data = new Date().getFullYear()

    return (
        <div className="w-full flex justify-center bg-white border-t border-gray-200">
            <div className="w-full max-w-7xl flex justify-between items-center px-8 h-16">

                <span className="text-sm text-gray-500">
                    💊 Farmácia Compartilhada © {data} desenvolvido por Marlon Panerari
                </span>

                <div className="flex items-center gap-3 text-[#1D9E75]">
                    <LinkedinLogoIcon size={20} weight="bold" className="cursor-pointer" />
                    <InstagramLogoIcon size={20} weight="bold" className="cursor-pointer" />
                    <FacebookLogoIcon size={20} weight="bold" className="cursor-pointer" />
                </div>

            </div>
        </div>
    )
}

export default Footer