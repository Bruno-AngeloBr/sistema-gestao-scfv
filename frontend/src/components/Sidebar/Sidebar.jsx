const menuItems = [
    'Matrícula',
    'Alunos',
    'Chamada',
    'Relatórios',
    'Declarações',
    'Evolução',
    'Desligamento',
    'Cadastro de usuários',
    'Sobre',
    'Sair'
]

function Sidebar() {
    return (
        <aside>
            <nav>
                <ul>
                    {menuItems.map((item) => (
                        <li key={item}>
                            <button>{item}</button>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    )
}

export default Sidebar