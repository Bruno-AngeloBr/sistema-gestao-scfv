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
    { nome: 'Turmas',rota: '/turmas'},
    { nome: 'Créditos', rota: '/creditos' },
    
]

function Sidebar() {
    const usuario = JSON.parse(sessionStorage.getItem('usuario'))

    return (
        <aside className="sidebar">
            <nav className="sidebar-nav">
                <ul className="sidebar-list">
                    {menuItems
                        .filter((item) =>
                            item.rota !== '/usuarios' || usuario?.perfil === 1
                        )
                        .map((item) => (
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