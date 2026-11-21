import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { requisicaoApi } from '../../services/api'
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
    const usuarioLogado = JSON.parse(sessionStorage.getItem('usuario'))

    const [nome, setNome] = useState('')
    const [senha, setSenha] = useState('')
    const [mostrarSenha, setMostrarSenha] = useState(false)
    const [nivelAcesso, setNivelAcesso] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [usuarios, setUsuarios] = useState([])
    const [carregandoUsuarios, setCarregandoUsuarios] = useState(true)

    async function carregarUsuarios() {
        try {
            setCarregandoUsuarios(true)

            const resposta = await requisicaoApi('/api/Usuarios')

            setUsuarios(resposta)
        } catch (erro) {
            console.error('Erro ao carregar usuários:', erro)
            setMensagem('Não foi possível carregar a lista de usuários.')
        } finally {
            setCarregandoUsuarios(false)
        }
    }

    useEffect(() => {
        carregarUsuarios()
    }, [])

    async function alterarStatusUsuario(usuario) {
        const acao = usuario.ativo ? 'desativar' : 'reativar'

        const confirmar = window.confirm(
            `Deseja realmente ${acao} o usuário ${usuario.nome}?`
        )

        if (!confirmar) return

        if (usuario.id === usuarioLogado?.id && usuario.ativo) {
            setMensagem('Você não pode desativar sua própria conta.')
            return
        }

        try {
            await requisicaoApi(`/api/Usuarios/${usuario.id}/status`, {
                method: 'PUT',
            })

            setMensagem('Status do usuário atualizado com sucesso!')
            await carregarUsuarios()
        } catch (erro) {
            console.error('Erro ao alterar status do usuário:', erro)
            setMensagem(erro.message || 'Não foi possível alterar o status do usuário.')
        }
    }

    async function cadastrarUsuario(event) {
        event.preventDefault()

        setMensagem('')

        if (!nome.trim() || !senha || !nivelAcesso) {
            setMensagem('Preencha o nome de usuário, a senha e selecione um nível de acesso.')
            return
        }

        try {
            await requisicaoApi('/api/Usuarios', {
                method: 'POST',
                body: JSON.stringify({
                    nome: nome.trim(),
                    senha: senha,
                    perfil: niveisAcesso.indexOf(nivelAcesso) + 1
                })
            })

            setMensagem('Usuário cadastrado com sucesso!')

            setNome('')
            setSenha('')
            setNivelAcesso('')
            setMostrarSenha(false)

        } catch (erro) {
            console.error('Erro ao cadastrar usuário:', erro)
            setMensagem(erro.message || 'Não foi possível cadastrar o usuário.')
        }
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

                    <h2>Cadastrar usuário</h2>

                    <p>
                        Informe o nome do usuário e defina seu nível de acesso.
                    </p>
                </div>

                <form className="usuarios-formulario" onSubmit={cadastrarUsuario}>
                    <div className="usuarios-campo">
                        <label htmlFor="usuario-nome">
                            Nome de usuário
                        </label>

                        <input
                            id="usuario-nome"
                            type="text"
                            placeholder="Digite o nome de usuário"
                            value={nome}
                            onChange={(event) => {
                                setNome(event.target.value)
                                setMensagem('')
                            }}
                            autoComplete="username"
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
                            Cadastrar usuário
                        </button>
                    </div>
                </form>
                <section className="usuarios-lista">
                    <h2>Usuários cadastrados</h2>

                    {carregandoUsuarios ? (
                        <p>Carregando usuários...</p>
                    ) : usuarios.length === 0 ? (
                        <p>Nenhum usuário cadastrado.</p>
                    ) : (
                        <div className="usuarios-tabela-container">
                            <table className="usuarios-tabela">
                                <thead>
                                    <tr>
                                        <th>Nome de usuário</th>
                                        <th>Perfil</th>
                                        <th>Status</th>
                                        <th>Ações</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {usuarios.map((usuario) => (
                                        <tr key={usuario.id}>
                                            <td>{usuario.nome}</td>
                                            <td>{usuario.perfil}</td>
                                            <td>
                                                {usuario.ativo ? 'Ativo' : 'Inativo'}
                                            </td>
                                            <td>
                                                <button
                                                    type="button"
                                                    className={usuario.ativo ? 'botao-desativar' : 'botao-reativar'}
                                                    onClick={() => alterarStatusUsuario(usuario)}
                                                    disabled={usuario.id === usuarioLogado?.id && usuario.ativo}
                                                >
                                                    {usuario.ativo ? 'Desativar' : 'Reativar'}
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </div>
        </section>
    )
}



export default Usuarios