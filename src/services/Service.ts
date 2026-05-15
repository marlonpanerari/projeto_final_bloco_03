import axios from "axios"

const api = axios.create({
    baseURL: "https://farmacia-a6n2.onrender.com"
})

export const buscar = async (url: string, setDado: Function) => {
    const resposta = await api.get(url)
    setDado(resposta.data)
}

export const cadastrar = async (url: string, dado: Object, setDado: Function) => {
    const resposta = await api.post(url, dado)
    setDado(resposta.data)
}

export const atualizar = async (url: string, dado: Object, setDado: Function) => {
    const resposta = await api.put(url, dado)
    setDado(resposta.data)
}

export const deletar = async (url: string) => {
    await api.delete(url)
}