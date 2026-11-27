
import './Identificacao.css'
import { useState } from 'react'

function Identificacao() {
    const [dataNascimento, setDataNascimento] = useState('')

    function calcularIdade(data) {
        if (!data) return ''

        const nascimento = new Date(`${data}T00:00:00`)
        const hoje = new Date()

        let idade = hoje.getFullYear() - nascimento.getFullYear()

        const aindaNaoFezAniversario =
            hoje.getMonth() < nascimento.getMonth() ||
            (
                hoje.getMonth() === nascimento.getMonth() &&
                hoje.getDate() < nascimento.getDate()
            )

        if (aindaNaoFezAniversario) {
            idade--
        }

        return idade >= 0 ? idade : ''
    }

    return (
        <section className="identificacao">
            <h2 className="identificacao-titulo">
                1. Identificação da Criança/Adolescente
            </h2>

            <div className="identificacao-colunas">
                <div className="identificacao-coluna">
            {/* Dados da criança ou adolescente */}
            <div className="identificacao-bloco">
                <h3>Dados da criança/adolescente</h3>

                <div className="identificacao-grade">
                    <label className="campo-identificacao campo-largo">
                        Nome completo
                        <input type="text" name="nomeCompleto" required/>
                    </label>

                    <label className="campo-identificacao">
                        Data de nascimento
                        <input
                            type="date"
                            name="dataNascimento"
                            required
                            value={dataNascimento}
                            onChange={(event) => setDataNascimento(event.target.value)}
                        />
                    </label>

                    <label className="campo-identificacao" >
                        Idade
                        <input
                            type="number"
                            name="idade"
                            min="0"
                            max="120"
                            value={calcularIdade(dataNascimento)}
                            readOnly
                            required
                        />
                    </label>

                    <label className="campo-identificacao">
                        Sexo
                        <select name="sexo" defaultValue="">
                            <option value="" disabled>
                                Selecione
                            </option>
                            <option value="feminino">Feminino</option>
                            <option value="masculino">Masculino</option>
                            <option value="nao-informado">
                                Prefere não informar
                            </option>
                        </select>
                    </label>

                    <label className="campo-identificacao">
                        RG
                        <input type="text" name="rgCrianca" required/>
                    </label>

                    <label className="campo-identificacao">
                        CPF
                        <input type="text" name="cpfCrianca" required/>
                    </label>

                    <label className="campo-identificacao campo-largo">
                        Endereço
                        <input type="text" name="endereco" required/>
                    </label>

                    <label className="campo-identificacao">
                        Bairro
                        <input type="text" name="bairro" required/>
                    </label>
                    
                    <label className="campo-identificacao campo-largo">
                        A criança ou adolescente possui alguma necessidade
                        específica? Qual?
                        <textarea
                            name="necessidadeEspecifica"
                            rows="3" required
                        />
                    </label>
                </div>
            </div>

            {/* Responsável principal */}
            <div className="identificacao-bloco">
                <h3>Dados do responsável principal</h3>

                <div className="identificacao-grade">
                    <label className="campo-identificacao campo-largo">
                        Nome completo
                        <input type="text" name="nomeResponsavel1" required/>
                    </label>

                    <label className="campo-identificacao">
                        Grau de parentesco
                        <input type="text" name="parentesco1" required/>
                    </label>

                    <label className="campo-identificacao">
                        Telefone
                        <input type="tel" name="telefone1" required/>
                    </label>

                    <label className="campo-identificacao">
                        RG
                        <input type="text" name="rgResponsavel1" required/>
                    </label>

                    <label className="campo-identificacao">
                        CPF
                        <input type="text" name="cpfResponsavel1" required/>
                    </label>

                    <label className="campo-identificacao">
                        Profissão/Ocupação
                        <input type="text" name="profissao1" required/>
                    </label>

                    <label className="campo-identificacao">
                        Local de trabalho
                        <input type="text" name="trabalho1" required/>
                    </label>

                    <label className="campo-identificacao">
                        Renda mensal (R$)
                        <input
                            type="number"
                            name="renda1"
                            min="0"
                            step="0.01" required
                        />
                    </label>
                </div>
            </div>
                </div>

                <div className="identificacao-coluna">
            {/* Segundo responsável */}
            <div className="identificacao-bloco">
                <h3>Dados do segundo responsável</h3>

                <div className="identificacao-grade">
                    <label className="campo-identificacao campo-largo">
                        Nome completo
                        <input type="text" name="nomeResponsavel2" />
                    </label>

                    <label className="campo-identificacao">
                        Grau de parentesco
                        <input type="text" name="parentesco2" />
                    </label>

                    <label className="campo-identificacao">
                        Telefone
                        <input type="tel" name="telefone2" />
                    </label>

                    <label className="campo-identificacao">
                        RG
                        <input type="text" name="rgResponsavel2" />
                    </label>

                    <label className="campo-identificacao">
                        CPF
                        <input type="text" name="cpfResponsavel2" />
                    </label>

                    <label className="campo-identificacao">
                        Profissão/Ocupação
                        <input type="text" name="profissao2" />
                    </label>

                    <label className="campo-identificacao">
                        Local de trabalho
                        <input type="text" name="trabalho2" />
                    </label>

                    <label className="campo-identificacao">
                        Renda mensal (R$)
                        <input
                            type="number"
                            name="renda2"
                            min="0"
                            step="0.01" 
                        />
                    </label>
                </div>
            </div>

            {/* Cuidador principal */}
            <div className="identificacao-bloco">
                <h3>Responsável pelos cuidados diários</h3>

                <div className="identificacao-grade">
                    <label className="campo-identificacao campo-largo">
                        Quem é o principal responsável pelos cuidados do dia a dia?
                        <input
                            type="text"
                            name="responsavelCuidados" required
                        />
                    </label>
                </div>
            </div>

            {/* Cadastro social */}
            <div className="identificacao-bloco">
                <h3>Cadastro Social — CadÚnico</h3>

                <div className="identificacao-grade">
                    <label className="campo-identificacao campo-largo">
                        Número do NIS da criança/adolescente
                        <input
                            type="text"
                            name="nis"
                            inputMode="numeric"  required
                        />
                    </label>
                </div>

                <fieldset className="beneficios-grupo">
                    <legend>Recebe benefícios sociais? Selecione os benefícios</legend>

                    <div className="beneficios-opcoes">
                        <label className="beneficio-opcao">
                            <input
                                type="checkbox"
                                name="beneficios"
                                value="bolsa-familia" 
                            />
                            Bolsa Família
                        </label>

                        <label className="beneficio-opcao">
                            <input
                                type="checkbox"
                                name="beneficios"
                                value="bpc"
                            />
                            BPC
                        </label>

                        <label className="beneficio-opcao">
                            <input
                                type="checkbox"
                                name="beneficios"
                                value="auxilio-brasil"
                            />
                            Auxílio Brasil
                        </label>

                        <label className="beneficio-opcao">
                            <input
                                type="checkbox"
                                name="beneficios"
                                value="outros"
                            />
                            Outros
                        </label>
                    </div>
                </fieldset>

                <div className="identificacao-grade">
                    <label className="campo-identificacao">
                        Valor total dos benefícios (R$)
                        <input
                            type="number"
                            name="valorBeneficios"
                            min="0"
                            step="0.01"
                        />
                    </label>
                </div>
            </div>
                </div>
            </div>
        </section>
    )
}

export default Identificacao
