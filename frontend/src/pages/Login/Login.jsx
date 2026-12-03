
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'
import { requisicaoApi } from '../../services/api'
import logoFundacao from '../../assets/fundacao-amigos.png'
import bannerCriancas from '../../assets/criancas-scfv.png'

function Login() {
    const navigate = useNavigate()

    const [usuario, setUsuario] = useState('')
    const [senha, setSenha] = useState('')
    const [mostrarSenha, setMostrarSenha] = useState(false)
    const [mensagem, setMensagem] = useState('')
    const [modoPrimeiroAcesso, setModoPrimeiroAcesso] = useState(false)
    const [novaSenha, setNovaSenha] = useState('')
    const [confirmarSenha, setConfirmarSenha] = useState('')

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

    async function realizarPrimeiroAcesso(event) {
        event.preventDefault()
        setMensagem('')

        if (novaSenha !== confirmarSenha) {
            setMensagem('A confirmação da senha não corresponde.')
            return
        }

        if (novaSenha.length < 6) {
            setMensagem('A nova senha deve ter pelo menos 6 caracteres.')
            return
        }

        try {
            const dados = await requisicaoApi('/api/Auth/primeiro-acesso', {
                method: 'POST',
                body: JSON.stringify({
                    nome: usuario,
                    senhaTemporaria: senha,
                    novaSenha: novaSenha,
                    confirmarSenha: confirmarSenha
                })
            })

            setMensagem(dados.mensagem)
            setModoPrimeiroAcesso(false)
            setSenha('')
            setNovaSenha('')
            setConfirmarSenha('')

        } catch (erro) {
            setMensagem(
                erro.message || 'Não foi possível realizar o primeiro acesso.'
            )
        }
    }

    return (
        <main className="login-page">
            <header className="login-brand">
                <img
                    className="login-logo"
                    src={logoFundacao}
                    alt="Fundação Amigos de João Bidu"
                />
                <h1 className="login-title">
                    Acesso ao sistema de gestão do SCFV
                </h1>
                <span className="login-scfv" aria-label="SCFV">
                    <span>S</span>
                    <span>C</span>
                    <span>F</span>
                    <span>V</span>
                </span>
            </header>

            <section className="login-container">
                <form
                    className="login-form"
                    onSubmit={modoPrimeiroAcesso ? realizarPrimeiroAcesso : entrar}
                >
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
                        <label htmlFor="login-senha">
                            {modoPrimeiroAcesso ? 'Senha temporária' : 'Senha'}
                        </label>
                        <div className="login-password">
                            <input
                                id="login-senha"
                                type={mostrarSenha ? 'text' : 'password'}
                                placeholder={
                                    modoPrimeiroAcesso
                                        ? 'Digite sua senha temporária'
                                        : 'Digite sua senha'
                                }
                                value={senha}
                                onChange={(event) => {
                                    setSenha(event.target.value)
                                    setMensagem('')
                                }}
                                autoComplete={modoPrimeiroAcesso ? 'off' : 'current-password'}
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

                    {modoPrimeiroAcesso && (
                        <>
                        <div className="login-field">
                            <label htmlFor="login-nova-senha">Nova senha</label>
                            <input
                            id="login-nova-senha"
                            type="password"
                            placeholder="Digite sua nova senha"
                            value={novaSenha}
                            onChange={(event) => setNovaSenha(event.target.value)}
                            autoComplete="new-password"
                            required
                            />
                        </div>
                        <div className="login-field">
                            <label htmlFor="login-confirmar-senha">
                                Confirmar nova senha
                            </label>
                            <input
                            id="login-confirmar-senha"
                            type="password"
                            placeholder="Confirme sua nova senha"
                            value={confirmarSenha}
                            onChange={(event) => setConfirmarSenha(event.target.value)}
                            autoComplete="new-password"
                            required
                             />
                         </div>
                        </>
                    )}  

                    {!modoPrimeiroAcesso ? (
                        <button
                            type="button"
                            className="login-forgot"
                            onClick={() => {
                                setModoPrimeiroAcesso(true)
                                setMensagem('')
                            }}
                        >
                            Primeiro acesso
                        </button>
                    ) : (
                        <button
                            type="button"
                            className="login-forgot"
                            onClick={() => {
                                setModoPrimeiroAcesso(false)
                                setNovaSenha('')
                                setConfirmarSenha('')
                                setMensagem('')
                            }}
                        >
                            Voltar para login
                        </button>
                    )}

                    {mensagem && (
                        <p className="login-message" role="status">
                            {mensagem}
                        </p>
                    )}

                    <button type="submit" className="login-button">
                        {modoPrimeiroAcesso ? 'Cadastrar senha' : 'Entrar'}
                    </button>
                </form>
            </section>
            <img
                className="login-banner"
                src={bannerCriancas}
                alt=""
            />
        </main>
    )
}

export default Login
