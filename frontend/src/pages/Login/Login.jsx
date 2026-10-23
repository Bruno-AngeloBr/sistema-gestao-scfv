
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'
import { requisicaoApi } from '../../services/api'

function Login() {
    const navigate = useNavigate()

    const [usuario, setUsuario] = useState('')
    const [senha, setSenha] = useState('')
    const [mostrarSenha, setMostrarSenha] = useState(false)
    const [mensagem, setMensagem] = useState('')

    // function entrar(event) {
    //     event.preventDefault()

    //     setMensagem(
    //         'A autenticação será conectada ao backend do sistema.'
    //     )
    // }

    async function entrar(event) {
        event.preventDefault()
        setMensagem('')

        try {
            const dados = await requisicaoApi('/api/Auth/login', {
                method: 'POST',
                body: JSON.stringify({
                    nome: usuario,
                    senha: senha,
                }),
            })

            sessionStorage.setItem('token', dados.token)

            sessionStorage.setItem(
                'usuario',
                JSON.stringify({
                    id: dados.id,
                    nome: dados.nome,
                    perfil: dados.perfil,
                })
            )

            navigate('/dashboard')
        } catch (erro) {
            setMensagem(
                erro.message || 'Não foi possível realizar o login.'
            )
        }
    }

    function recuperarSenha() {
        setMensagem(
            'A recuperação de senha será disponibilizada na integração com o backend.'
        )
    }

    return (
        <main className="login-page">
            <header className="login-brand">
                <div className="login-logo" aria-label="Fundação Amigos de João Bidú">
                    FUNDAÇÃO
                    <strong>AMIGOS DE JOÃO BIDÚ</strong>
                </div>
                <h1>CADASTRO DE USUÁRIOS</h1>
            </header>

            <section className="login-container">
                <form className="login-form" onSubmit={entrar}>
                    <div className="login-field">
                        <label htmlFor="login-usuario">Usuário</label>
                        <input
                            id="login-usuario"
                            type="text"
                            placeholder="Digite seu usuário"
                            value={usuario}
                            onChange={(event) => {
                                setUsuario(event.target.value)
                                setMensagem('')
                            }}
                            autoComplete="username"
                            required
                        />
                    </div>

                    <div className="login-field">
                        <label htmlFor="login-senha">Senha</label>
                        <div className="login-password">
                            <input
                                id="login-senha"
                                type={mostrarSenha ? 'text' : 'password'}
                                placeholder="Digite sua senha"
                                value={senha}
                                onChange={(event) => {
                                    setSenha(event.target.value)
                                    setMensagem('')
                                }}
                                autoComplete="current-password"
                                required
                            />
                            <button
                                type="button"
                                className="login-password-toggle"
                                aria-label={
                                    mostrarSenha
                                        ? 'Ocultar senha'
                                        : 'Mostrar senha'
                                }
                                aria-pressed={mostrarSenha}
                                onClick={() =>
                                    setMostrarSenha((visivel) => !visivel)
                                }
                            >
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    focusable="false"
                                >
                                    <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z" />
                                    <circle cx="12" cy="12" r="2.5" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="login-forgot"
                        onClick={recuperarSenha}
                    >
                        Esqueceu a senha?
                    </button>

                    {mensagem && (
                        <p className="login-message" role="status">
                            {mensagem}
                        </p>
                    )}

                    <button type="submit" className="login-button">
                        Entrar
                    </button>
                </form>

                <div className="login-footer">
                    <span className="login-scfv" aria-label="SCFV">
                        <span>S</span>
                        <span>C</span>
                        <span>F</span>
                        <span>V</span>
                    </span>
                    <button
                        type="button"
                        className="login-back"
                        onClick={() => navigate(-1)}
                    >
                        Voltar
                    </button>
                </div>
            </section>
        </main>
    )
}

export default Login
