import './Creditos.css'
import logoUnisagrado from '../../assets/unisagrado.png'
import logoUnisagradoExtensao from '../../assets/unisagrado-extensao.png'

const integrantes = [
    'Bruno Angelo de Camargo Abreu',
    'Eduardo Merlin Simão',
    'Fábio Issamu Takizawa',
    'Yngrid Talita Ferreira Florêncio Peres',
]

function Creditos() {
    return (
        <main className="creditos-page">
            <header className="creditos-heading">
                <p>Projeto de Extensão · Fábrica de Software</p>
                <h1>Gestão do SCFV</h1>
                <span>Fundação Amigos de João Bidu</span>
            </header>

            <section className="creditos-projeto">
                <h2>Sobre o projeto</h2>
                <p>
                    Uma plataforma online para apoiar a gestão interna do
                    Serviço de Convivência e Fortalecimento de Vínculos,
                    centralizando informações das crianças e dos adolescentes
                    atendidos pela Fundação.
                </p>
            </section>

            <section className="creditos-equipe">
                <h2>Integrantes</h2>
                <ul>
                    {integrantes.map((integrante) => (
                        <li key={integrante}>{integrante}</li>
                    ))}
                </ul>
            </section>

            <section className="creditos-orientacao">
                <h2>Coordenação e colaboração</h2>
                <p>
                    <strong>Professor coordenador:</strong> Prof. Dr. Elvio
                    Gilberto da Silva
                </p>
                <p>
                    <strong>Orientador do projeto:</strong> Luiz Guilherme
                    Tiritan Martins
                </p>
                <p>
                    <strong>Orientador do projeto:</strong> Pedro Guermandi
                    Bressan
                </p>
                <p>
                    <strong>Orientador professor:</strong> Luis Felipe Grael
                    Tinós
                </p>
                <p>
                    <strong>Orientador do projeto:</strong> Yago da Silva Leme
                </p>
                <p>
                    <strong>Orientadora professora:</strong> Camila Pellizon
                    Floret
                </p>
            </section>

            <footer className="creditos-marcas">
                <img
                    src={logoUnisagrado}
                    alt="Unisagrado — Ensino Superior de Excelência"
                />
                <img
                    src={logoUnisagradoExtensao}
                    alt="Unisagrado — Coordenadoria de Extensão"
                />
            </footer>
        </main>
    )
}

export default Creditos
