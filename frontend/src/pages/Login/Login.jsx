
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

function Login() {
    const navigate = useNavigate()

    const [usuario, setUsuario] = useState('')
    const [senha, setSenha] = useState('')
    const [mensagem, setMensagem] = useState('')

    function entrar(event) {
        event.preventDefault()

        setMensagem(
            'A autenticação será conectada ao backend do sistema.'
        )
    }

    function recuperarSenha() {
        setMensagem(
            'A recuperação de senha será disponibilizada na integração com o backend.'
        )
    }

    return (
        <main className="login-page">
            <section className="login-container">
                <h1>CADASTRO DE USUÁRIOS</h1>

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
                        <input
                            id="login-senha"
                            type="password"
                            placeholder="Digite sua senha"
                            value={senha}
                            onChange={(event) => {
                                setSenha(event.target.value)
                                setMensagem('')
                            }}
                            autoComplete="current-password"
                            required
                        />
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
                    <span className="login-scfv">SCFV</span>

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
