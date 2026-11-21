import './CondicoesDeVida.css'

function CondicoesDeVida() {
  return (
    <section className="condicoes-vida">
      <h2 className="condicoes-vida-titulo">6. Condições de Vida e Rotina</h2>

      <div className="condicoes-vida-colunas">
        <div className="condicoes-vida-coluna">
          <fieldset className="campo-condicoes grupo-condicoes">
            <legend>Tipo de moradia</legend>
            <div className="condicoes-opcoes">
              <label>
                <input type="radio" name="tipoMoradia" value="propria" />
                Própria
              </label>
              <label>
                <input type="radio" name="tipoMoradia" value="alugada" />
                Alugada
              </label>
              <label>
                <input type="radio" name="tipoMoradia" value="cedida" />
                Cedida
              </label>
            </div>
          </fieldset>

          <div className="campo-condicoes campo-comodos">
            <label htmlFor="quantidadeComodos">Nº de cômodos:</label>
            <input
              id="quantidadeComodos"
              name="quantidadeComodos"
              type="number"
              min="0"
            />
          </div>

          <div className="campo-condicoes">
            <label htmlFor="rotinaDiaria">
              Como é a rotina diária da criança/adolescente?
            </label>
            <textarea id="rotinaDiaria" name="rotinaDiaria" rows="2" />
          </div>

          <div className="campo-condicoes">
            <label htmlFor="cuidadorPeriodo">
              Com quem fica no período fora da escola?
            </label>
            <textarea id="cuidadorPeriodo" name="cuidadorPeriodo" rows="2" />
          </div>

          <fieldset className="campo-condicoes grupo-condicoes">
            <legend>A família enfrenta alguma dificuldade atualmente?</legend>
            <div className="condicoes-opcoes condicoes-opcoes-dificuldades">
              <label>
                <input
                  type="checkbox"
                  name="dificuldadesFamilia"
                  value="financeira"
                />
                Financeira
              </label>
              <label>
                <input
                  type="checkbox"
                  name="dificuldadesFamilia"
                  value="moradia"
                />
                Moradia
              </label>
              <label>
                <input
                  type="checkbox"
                  name="dificuldadesFamilia"
                  value="alimentacao"
                />
                Alimentação
              </label>
              <label>
                <input
                  type="checkbox"
                  name="dificuldadesFamilia"
                  value="acesso-servicos"
                />
                Acesso a serviços
              </label>
              <label>
                <input
                  type="checkbox"
                  name="dificuldadesFamilia"
                  value="outros"
                />
                Outros
              </label>
              <input
                className="condicoes-outras-input"
                id="outraDificuldade"
                name="outraDificuldade"
                type="text"
                aria-label="Especifique outras dificuldades da família"
              />
            </div>
          </fieldset>

          <div className="campo-condicoes">
            <label htmlFor="redeApoio">
              A família conta com rede de apoio? Qual?
            </label>
            <textarea id="redeApoio" name="redeApoio" rows="2" />
          </div>

          <fieldset className="campo-condicoes grupo-condicoes condicoes-vida-escolar">
            <legend>7. Vida Escolar</legend>
            <div className="condicoes-matricula-escolar">
              <span>Está matriculado na escola?</span>
              <div className="condicoes-opcoes">
                <label>
                  <input
                    type="radio"
                    name="matriculadoEscola"
                    value="sim"
                  />
                  Sim
                </label>
                <label>
                  <input
                    type="radio"
                    name="matriculadoEscola"
                    value="nao"
                  />
                  Não
                </label>
                <label className="condicoes-campo-inline" htmlFor="anoSerie">
                  Ano/série:
                </label>
                <input
                  className="condicoes-input-inline"
                  id="anoSerie"
                  name="anoSerie"
                  type="text"
                />
                <label className="condicoes-campo-inline" htmlFor="turnoEscolar">
                  Turno:
                </label>
                <input
                  className="condicoes-input-inline"
                  id="turnoEscolar"
                  name="turnoEscolar"
                  type="text"
                />
              </div>
            </div>
            <div className="campo-condicoes">
              <label htmlFor="nomeEscola">Nome da escola:</label>
              <input
              id="nomeEscola"
              name="nomeEscola"
              type="text"
              />
            </div>
            <div className="condicoes-frequencia-escolar">
              <span>Frequenta a escola regularmente?</span>
              <div className="condicoes-opcoes">
                <label>
                  <input
                    type="radio"
                    name="frequenciaRegular"
                    value="sim"
                  />
                  Sim
                </label>
                <label>
                  <input
                    type="radio"
                    name="frequenciaRegular"
                    value="nao"
                  />
                  Não
                </label>
              </div>
            </div>
          </fieldset>
        </div>

        <div className="condicoes-vida-coluna">
          <fieldset className="campo-condicoes grupo-condicoes">
            <legend>Já apresentou faltas frequentes?</legend>
            <div className="condicoes-opcoes">
              <label>
                <input
                  type="radio"
                  name="faltasFrequentes"
                  value="sim"
                />
                Sim
              </label>
              <label>
                <input
                  type="radio"
                  name="faltasFrequentes"
                  value="nao"
                />
                Não
              </label>
            </div>
          </fieldset>

          <div className="campo-condicoes">
            <label htmlFor="motivoFaltas">Por quê?</label>
            <textarea id="motivoFaltas" name="motivoFaltas" rows="2" />
          </div>

          <div className="campo-condicoes">
            <label htmlFor="dificuldadesAprendizagem">
              Possui dificuldades de aprendizagem?
            </label>
            <textarea
              id="dificuldadesAprendizagem"
              name="dificuldadesAprendizagem"
              rows="2"
            />
          </div>

          <div className="campo-condicoes">
            <label htmlFor="problemasComportamento">
              Já houve problemas de comportamento na escola?
            </label>
            <textarea
              id="problemasComportamento"
              name="problemasComportamento"
              rows="2"
            />
          </div>

          <div className="campo-condicoes">
            <label htmlFor="contatoEscola">
              A escola já acionou a família? Em quais situações?
            </label>
            <textarea id="contatoEscola" name="contatoEscola" rows="2" />
          </div>

          <div className="campo-condicoes">
            <label htmlFor="relacaoEscola">
              Como é a relação com colegas e professores?
            </label>
            <textarea id="relacaoEscola" name="relacaoEscola" rows="2" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default CondicoesDeVida
