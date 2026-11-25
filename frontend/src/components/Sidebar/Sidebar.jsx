import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const menuItems = [
    { nome: 'Dashboard', rota: '/dashboard' },
    { nome: 'Matrícula', rota: '/matricula' },
    { nome: 'Alunos', rota: '/alunos' },
    { nome: 'Chamada', rota: '/chamada' },
    { nome: 'Relatórios', rota: '/relatorios' },
    { nome: 'Declarações', rota: '/declaracoes' },
    { nome: 'Evolução', rota: '/evolucao' },
    { nome: 'Desligamento', rota: '/desligamento' },
    { nome: 'Cadastro de usuários', rota: '/usuarios' },
    { nome: 'Turmas', rota: '/turmas' },
    { nome: 'Créditos', rota: '/creditos' },
]

const rotasEducadorCuidador = [
    '/dashboard',
    '/chamada',
    '/creditos',
]

function Sidebar() {
    const usuario = JSON.parse(
        sessionStorage.getItem('usuario') || 'null'
    )

    const perfil = Number(usuario?.perfil)

    const itensVisiveis = menuItems.filter((item) => {
        // Cadastro de usuários: somente Coordenação
        if (item.rota === '/usuarios') {
            return perfil === 1
        }

        // Educadores e Cuidadores: somente Dashboard, Chamada e Créditos
        if (perfil === 4 || perfil === 5) {
            return rotasEducadorCuidador.includes(item.rota)
        }

        // Coordenação, Psicólogo e Assistente Social
        return true
    })

    return (
        <aside className="sidebar">
            <nav className="sidebar-nav">
                <ul className="sidebar-list">
                    {itensVisiveis.map((item) => (
                        <li key={item.rota}>
                            <NavLink
                                to={item.rota}
                                className={({ isActive }) =>
                                    isActive
                                        ? 'sidebar-link active'
                                        : 'sidebar-link'
                                }
                            >
                                {item.nome}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            <button
                className="sidebar-logout"
                onClick={() => window.location.href = '/login'}
            >
                Sair
            </button>
        </aside>
    )
}

export default Sidebar
