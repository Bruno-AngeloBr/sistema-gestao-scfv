import { NavLink } from 'react-router-dom'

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
    { nome: 'Créditos', rota: '/creditos' },
]

function Sidebar() {
    return (
        <aside>
            <nav>
                <ul>
                    {menuItems.map((item) => (
                        <li key={item.rota}>
                            <NavLink to={item.rota}>
                                {item.nome}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    )
}

export default Sidebar