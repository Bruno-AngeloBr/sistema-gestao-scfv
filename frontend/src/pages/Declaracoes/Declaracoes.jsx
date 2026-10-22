
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Declaracoes.css'

const alunosExemplo = [
    {
        id: 1,
        nome: 'Ana Oliveira',
        nascimento: '15/03/2012',
        periodo: 'Manhã',
        frequencia: 92,
        bairro: 'Centro',
    },
    {
        id: 2,
        nome: 'Carlos Santos',
        nascimento: '22/08/2011',
        periodo: 'Tarde',
        frequencia: 85,
        bairro: 'Vila Nova',
    },
    {
        id: 3,
        nome: 'Maria Souza',
        nascimento: '10/01/2013',
        periodo: 'Manhã',
        frequencia: 96,
        bairro: 'Centro',
    },
]

function Declaracoes() {
    const navigate = useNavigate()

    const [alunoId, setAlunoId] = useState('')
    const [tipo, setTipo] = useState('matricula')

    const alunoSelecionado = alunosExemplo.find(
        (aluno) => aluno.id === Number(alunoId)
    )

    function imprimirDeclaracao() {
        if (!alunoSelecionado) {
            window.alert('Selecione uma criança ou adolescente primeiro.')
            return
        }

        window.print()
    }

    return (
        <section className="declaracoes-page">
            <header className="declaracoes-heading">
                <h1>Declarações</h1>
                <p>
                    Prepare declarações de matrícula e frequência
                    dos participantes do SCFV.
                </p>
            </header>

            <div className="declaracoes-configuracao">
                <h2>Dados da declaração</h2>

                <div className="declaracoes-form-grid">
                    <label className="declaracoes-field">
                        <span>Criança/adolescente</span>

                        <select
                            value={alunoId}
                            onChange={(e) => setAlunoId(e.target.value)}
                        >
                            <option value="">
                                Selecione um participante
                            </option>

                            {alunosExemplo.map((aluno) => (
                                <option
                                    key={aluno.id}
                                    value={aluno.id}
                                >
                                    {aluno.nome}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="declaracoes-field">
                        <span>Tipo de declaração</span>

                        <select
                            value={tipo}
                            onChange={(e) => setTipo(e.target.value)}
                        >
                            <option value="matricula">
                                Declaração de matrícula
                            </option>

                            <option value="frequencia">
                                Declaração de frequência
                            </option>
                        </select>
                    </label>
                </div>

                <p className="declaracoes-nota">
                    Os participantes disponíveis são fictícios e servem
                    somente para testar a interface.
                </p>
            </div>

            <div className="declaracoes-documento">
                <div className="declaracoes-documento-topo">
                    <div className="declaracoes-logo">
                        <span>S</span><span>C</span><span>F</span><span>V</span>
                    </div>

                    <div className="declaracoes-instituicao">
                        <h2>FUNDAÇÃO AMIGOS DE JOÃO BIDÚ</h2>
                        <p>
                            Serviço de Convivência e Fortalecimento
                            de Vínculos — SCFV
                        </p>
                    </div>
                </div>

                <div className="declaracoes-conteudo">
                    <h1>
                        {tipo === 'matricula'
                            ? 'DECLARAÇÃO DE MATRÍCULA'
                            : 'DECLARAÇÃO DE FREQUÊNCIA'}
                    </h1>

                    {!alunoSelecionado ? (
                        <p className="declaracoes-placeholder">
                            Selecione um participante acima para
                            visualizar a declaração.
                        </p>
                    ) : (
                        <>
                            {tipo === 'matricula' ? (
                                <p className="declaracoes-texto">
                                    Declaramos que <strong>{alunoSelecionado.nome}</strong>,
                                    nascido(a) em{' '}
                                    <strong>{alunoSelecionado.nascimento}</strong>,
                                    frequenta o Serviço de Convivência e
                                    Fortalecimento de Vínculos (SCFV) da
                                    Fundação Amigos de João Bidú, no período da{' '}
                                    <strong>{alunoSelecionado.periodo.toLowerCase()}</strong>.
                                </p>
                            ) : (
                                <p className="declaracoes-texto">
                                    Declaramos que <strong>{alunoSelecionado.nome}</strong>,
                                    nascido(a) em{' '}
                                    <strong>{alunoSelecionado.nascimento}</strong>,
                                    frequenta o Serviço de Convivência e
                                    Fortalecimento de Vínculos (SCFV) da
                                    Fundação Amigos de João Bidú, no período
                                    da <strong>{alunoSelecionado.periodo.toLowerCase()}</strong>,
                                    com frequência de{' '}
                                    <strong>{alunoSelecionado.frequencia}%</strong>.
                                </p>
                            )}

                            {tipo === 'frequencia' && (
                                <p className="declaracoes-aviso">
                                    Percentual fictício para demonstração.
                                    A frequência oficial deverá ser calculada
                                    com base nas chamadas registradas.
                                </p>
                            )}

                            <div className="declaracoes-local-data">
                                Bairro <strong>{alunoSelecionado.bairro}</strong> — Bauru, ____ de __________________ de ______.
                            </div>

                            <div className="declaracoes-assinatura">
                                <div />
                                <p>Assinatura do responsável pela instituição</p>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <div className="declaracoes-acoes">
                <button
                    type="button"
                    className="declaracoes-button secondary"
                    onClick={() => navigate(-1)}
                >
                    Voltar
                </button>

                <button
                    type="button"
                    className="declaracoes-button primary"
                    onClick={imprimirDeclaracao}
                    disabled={!alunoSelecionado}
                >
                    Imprimir declaração
                </button>
            </div>
        </section>
    )
}

export default Declaracoes
