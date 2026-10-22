import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Usuarios.css'

const niveisAcesso = [
    'Coordenação',
    'Psicólogos',
    'Assistentes Sociais',
    'Educadores',
    'Cuidadores',
]

function Usuarios() {
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [mostrarSenha, setMostrarSenha] = useState(false)
    const [nivelAcesso, setNivelAcesso] = useState('')
    const [mensagem, setMensagem] = useState('')

    function enviarConvite(event) {
        event.preventDefault()

        setMensagem('')

        if (!email.trim() || !senha || !nivelAcesso) {
            setMensagem('Preencha o e-mail, a senha e selecione um nível de acesso.')
            return
        }

        setMensagem('Dados preenchidos. O cadastro será conectado posteriormente.')
    }

    return (
        <section className="usuarios-page">
            <header className="usuarios-heading">
                <h1>Cadastro de Usuários</h1>
                <p>
                    Convide profissionais para acessar o sistema de gestão do SCFV.
                </p>
            </header>

            <div className="usuarios-card">
                <div className="usuarios-card-heading">
                    <div className="usuarios-icone">
                        <span aria-hidden="true">+</span>
                    </div>

                    <h2>Convidar usuário</h2>

                    <p>
                        Informe o e-mail da pessoa e defina seu nível de acesso.
                    </p>
                </div>

                <form className="usuarios-formulario" onSubmit={enviarConvite}>
                    <div className="usuarios-campo">
                        <label htmlFor="usuario-email">
                            E-mail para cadastro
                        </label>

                        <input
                            id="usuario-email"
                            type="email"
                            placeholder="exemplo@email.com"
                            value={email}
                            onChange={(event) => {
                                setEmail(event.target.value)
                                setMensagem('')
                            }}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="usuarios-campo">
                        <label htmlFor="usuario-senha">Senha</label>

                        <div className="usuarios-senha">
                            <input
                                id="usuario-senha"
                                type={mostrarSenha ? 'text' : 'password'}
                                placeholder="Digite uma senha"
                                value={senha}
                                onChange={(event) => {
                                    setSenha(event.target.value)
                                    setMensagem('')
                                }}
                                autoComplete="new-password"
                                minLength={8}
                                required
                            />
                            <button
                                type="button"
                                className="usuarios-mostrar-senha"
                                aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
                                aria-pressed={mostrarSenha}
                                onClick={() => setMostrarSenha((visivel) => !visivel)}
                            >
                                {mostrarSenha ? 'Ocultar' : 'Mostrar'}
                            </button>
                        </div>
                        <small className="usuarios-ajuda-senha">
                            Use pelo menos 8 caracteres.
                        </small>
                    </div>

                    <fieldset className="usuarios-niveis">
                        <legend>Nível de acesso</legend>

                        <p>
                            Selecione o perfil que será associado ao usuário.
                        </p>

                        <div className="usuarios-opcoes">
                            {niveisAcesso.map((nivel) => (
                                <label
                                    className={`usuarios-opcao ${
                                        nivelAcesso === nivel ? 'selecionado' : ''
                                    }`}
                                    key={nivel}
                                >
                                    <input
                                        type="radio"
                                        name="nivelAcesso"
                                        value={nivel}
                                        checked={nivelAcesso === nivel}
                                        onChange={(event) => {
                                            setNivelAcesso(event.target.value)
                                            setMensagem('')
                                        }}
                                        required
                                    />

                                    <span>{nivel}</span>
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    {mensagem && (
                        <p
                            className="usuarios-mensagem"
                            role="status"
                        >
                            {mensagem}
                        </p>
                    )}

                    <div className="usuarios-acoes">
                        <button
                            type="button"
                            className="usuarios-botao secundario"
                            onClick={() => navigate(-1)}
                        >
                            Voltar
                        </button>

                        <button
                            type="submit"
                            className="usuarios-botao primario"
                        >
                            Enviar convite
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default Usuarios