
const API_URL = import.meta.env.VITE_API_URL

export async function requisicaoApi(endpoint, opcoes = {}) {
    const token = sessionStorage.getItem('token')

    const headers = {
        'Content-Type': 'application/json',
        ...opcoes.headers,
    }

    if (token) {
        headers.Authorization = `Bearer ${token}`
    }

    const resposta = await fetch(`${API_URL}${endpoint}`, {
        ...opcoes,
        headers,
    })

    const texto = await resposta.text()

    let dados = null

    if (texto) {
        try {
            dados = JSON.parse(texto)
        } catch {
            dados = texto
        }
    }

    if (!resposta.ok) {
        console.error(
            'ERRO NA API:',
            JSON.stringify({
                endpoint,
                status: resposta.status,
                resposta: dados
            }, null, 2)
        );

        throw new Error(
            (typeof dados === 'string' && dados.trim()) ||
            dados?.mensagem ||
            dados?.message ||
            dados?.title ||
            dados?.detail ||
            `Erro na requisição: ${resposta.status}`
        );
    }

    return dados
}
