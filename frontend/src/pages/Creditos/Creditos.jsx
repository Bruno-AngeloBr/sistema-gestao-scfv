import './Creditos.css'
import logoUnisagrado from '../../assets/unisagrado.png'
import logoUnisagradoExtensao from '../../assets/unisagrado-extensao.png'

const integrantes = [
    {
        nome: 'Bruno Angelo de Camargo Abreu',
        curso: 'Ciências da Computação — EAD',
    },
    {
        nome: 'Eduardo Merlin Simão',
        curso: 'Ciências da Computação',
    },
    {
        nome: 'Fábio Issamu Takizawa',
        curso: 'Ciências da Computação — EAD',
    },
    {
        nome: 'Yngrid Talita Ferreira Florêncio Peres',
        curso: 'Administração',
    },
]

function Creditos() {
    return (
        <main className="creditos-page">
            <header className="creditos-heading">
                <p>Projeto de Extensão Fábrica de Software</p>
                <h1>Gestão do SCFV — Fundação Amigos de João Bidu</h1>
                <span>Fundação Amigos de João Bidu</span>
            </header>

            <section className="creditos-projeto">
                <h2>Sobre o projeto</h2>
                <p>
                    Desenvolver uma plataforma web para apoiar a gestão interna
                    do Serviço de Convivência e Fortalecimento de Vínculos da
                    Fundação Amigos de João Bidu, centralizando informações de
                    crianças e adolescentes, matrículas, atividades, chamadas
                    e acompanhamentos.
                </p>
            </section>

            <section className="creditos-equipe">
                <h2>Integrantes do grupo</h2>
                <ul>
                    {integrantes.map((integrante) => (
                        <li key={integrante.nome}>
                            <strong>{integrante.nome}</strong>
                            <span>{integrante.curso}</span>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="creditos-orientacao">
                <h2>Coordenação e colaboração</h2>
                <p>
                    <strong>Professor Coordenador do Projeto:</strong>{' '}
                    Prof. Dr. Elvio Gilberto da Silva
                </p>
                <p>
                    <strong>Professores Colaboradores:</strong>{' '}
                    Prof. Me. Luis Felipe Grael Tinós e Profª. Esp. Camila
                    Pellizon Floret
                </p>
            </section>

            <section className="creditos-colaboradores">
                <h2>Colaboradores externos e coorientadores</h2>
                <ul>
                    <li>Luiz Guilherme Tiritan Martins</li>
                    <li>Pedro Guermandi Bressan</li>
                    <li>Yago da Silva Leme</li>
                </ul>
            </section>

            <footer className="creditos-marcas">
                <div className="creditos-marca">
                    <strong>Desenvolvimento:</strong>
                    <img
                        src={logoUnisagrado}
                        alt="Unisagrado — Ensino Superior de Excelência"
                    />
                </div>
                <div className="creditos-marca">
                    <strong>Apoio:</strong>
                    <img
                        src={logoUnisagradoExtensao}
                        alt="Unisagrado — Coordenadoria de Extensão"
                    />
                </div>
            </footer>
        </main>
    )
}

export default Creditos
