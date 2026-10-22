
import { useRef, useState } from 'react'

import Identificacao from './sections/Identificacao'
import Saude from './sections/Saude'
import ComposicaoFamiliar from './sections/ComposicaoFamiliar'
import CondicoesDeVida from './sections/CondicoesDeVida'
import Desenvolvimento from './sections/Desenvolvimento'
import Expectativas from './sections/Expectativas'
import ChecklistTecnico from './sections/ChecklistTecnico'
import Atividades from './sections/Atividades'

import './Matricula.css'

function Matricula() {
    const [secaoAtiva, setSecaoAtiva] = useState(0)
    const [mensagem, setMensagem] = useState('')
    const [tipoMensagem, setTipoMensagem] = useState('')

    const formularioRef = useRef(null)

    const secoes = [
        { nome: 'Identificação', componente: <Identificacao /> },
        { nome: 'Saúde', componente: <Saude /> },
        { nome: 'Composição Familiar', componente: <ComposicaoFamiliar /> },
        { nome: 'Condições de Vida e Rotina', componente: <CondicoesDeVida /> },
        { nome: 'Desenvolvimento e Comportamento', componente: <Desenvolvimento /> },
        { nome: 'Expectativas', componente: <Expectativas /> },
        { nome: 'Checklist Técnico', componente: <ChecklistTecnico /> },
        { nome: 'Atividades', componente: <Atividades /> }
    ]

    function trocarSecao(indice) {
        setSecaoAtiva(indice)
        setMensagem('')
        setTipoMensagem('')
    }

    function salvarMatricula(event) {
        event.preventDefault()

        const formulario = formularioRef.current

        if (!formulario) return

        const camposObrigatorios = Array.from(
            formulario.querySelectorAll('[required]')
        )

        const camposVazios = camposObrigatorios.filter((campo) => {
            if (campo.disabled) return false

            if (campo.type === 'checkbox') {
                return !campo.checked
            }

            if (campo.type === 'radio') {
                const grupo = Array.from(
                    formulario.querySelectorAll('input[type="radio"]')
                ).filter((opcao) => opcao.name === campo.name)

                return !grupo.some((opcao) => opcao.checked)
            }

            return !String(campo.value ?? '').trim()
        })

        if (camposVazios.length > 0) {
            const primeiroCampo = camposVazios[0]

            const secoesDOM = Array.from(
                formulario.querySelectorAll('.matricula-secao')
            )

            const indiceSecao = secoesDOM.findIndex((secao) =>
                secao.contains(primeiroCampo)
            )

            if (indiceSecao !== -1) {
                setSecaoAtiva(indiceSecao)
            }

            const nomesCampos = [
                ...new Set(
                    camposVazios.map((campo) => {
                        const texto = campo.labels?.[0]?.innerText

                        return (
                            texto?.replace(/\s+/g, ' ').trim() ||
                            campo.name ||
                            'Campo obrigatório'
                        )
                    })
                )
            ]

            setTipoMensagem('erro')
            setMensagem(
                `Preencha os campos obrigatórios: ${nomesCampos.join(', ')}.`
            )

            return
        }

        setTipoMensagem('sucesso')
        setMensagem(
            'Validação concluída! Para gravar a matrícula permanentemente, ainda precisamos conectar o formulário ao backend.'
        )
    }

    return (
        <main className="matricula-container">
            <h1>
                Ficha de Matrícula e Entrevista Psicossocial — SCFV (03–15 anos)
            </h1>

            <p className="matricula-subtitulo">
                Serviço de Convivência e Fortalecimento de Vínculos (SCFV)
            </p>

            <nav
                className="matricula-abas"
                aria-label="Seções da ficha de matrícula"
            >
                {secoes.map((secao, indice) => (
                    <button
                        key={secao.nome}
                        type="button"
                        className={
                            secaoAtiva === indice
                                ? 'matricula-aba ativa'
                                : 'matricula-aba'
                        }
                        onClick={() => trocarSecao(indice)}
                        aria-current={
                            secaoAtiva === indice ? 'step' : undefined
                        }
                    >
                        {secao.nome}
                    </button>
                ))}
            </nav>

            <form
                ref={formularioRef}
                onSubmit={salvarMatricula}
                noValidate
            >
                <div className="matricula-conteudo">
                    {secoes.map((secao, indice) => (
                        <div
                            key={secao.nome}
                            className="matricula-secao"
                            hidden={secaoAtiva !== indice}
                        >
                            {secao.componente}
                        </div>
                    ))}
                </div>

                {mensagem && (
                    <div
                        className={`matricula-mensagem ${tipoMensagem}`}
                        role="status"
                        aria-live="polite"
                    >
                        {mensagem}
                    </div>
                )}

                {secaoAtiva === secoes.length - 1 && (
                    <div className="matricula-acoes">
                        <button
                            type="submit"
                            className="matricula-botao-salvar"
                        >
                            <span aria-hidden="true">✓</span>
                            Salvar matrícula
                        </button>
                    </div>
                )}
            </form>
        </main>
    )
}

export default Matricula
