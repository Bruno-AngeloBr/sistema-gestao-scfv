
import './CondicoesDeVida.css'

function CondicoesDeVida() {
  return (
    <section className="condicoes-vida">
      <div className="condicoes-vida-cabecalho">
        <h2>Condições de Vida e Rotina</h2>
        <p>
          Registre informações sobre a moradia, a rotina familiar
          e a vida escolar da criança ou do adolescente.
        </p>
      </div>

      {/* CONDIÇÕES DE MORADIA */}
      <div className="condicoes-vida-bloco">
        <h3>Condições de moradia</h3>

        <div className="condicoes-vida-grade">
          <div className="campo-condicoes">
            <label htmlFor="tipoMoradia">Tipo de moradia</label>
            <select id="tipoMoradia" name="tipoMoradia" defaultValue="">
              <option value="">Selecione</option>
              <option value="propria">Própria</option>
              <option value="alugada">Alugada</option>
              <option value="cedida">Cedida</option>
              <option value="ocupacao">Ocupação</option>
              <option value="outra">Outra</option>
            </select>
          </div>

          <div className="campo-condicoes">
            <label htmlFor="quantidadeMoradores">
              Quantas pessoas moram na residência?
            </label>
            <input
              id="quantidadeMoradores"
              name="quantidadeMoradores"
              type="number"
              min="0"
              placeholder="Quantidade de moradores"
            />
          </div>

          <div className="campo-condicoes">
            <label htmlFor="quantidadeComodos">
              Quantidade de cômodos
            </label>
            <input
              id="quantidadeComodos"
              name="quantidadeComodos"
              type="number"
              min="0"
              placeholder="Quantidade de cômodos"
            />
          </div>

          <div className="campo-condicoes">
            <label htmlFor="situacaoMoradia">Condição da moradia</label>
            <select
              id="situacaoMoradia"
              name="situacaoMoradia"
              defaultValue=""
            >
              <option value="">Selecione</option>
              <option value="boa">Boa</option>
              <option value="regular">Regular</option>
              <option value="precaria">Precária</option>
              <option value="naoInformado">Não informado</option>
            </select>
          </div>
        </div>

        <div className="campo-condicoes">
          <span className="condicoes-vida-label">
            Serviços disponíveis na residência
          </span>

          <div className="condicoes-opcoes">
            <label>
              <input type="checkbox" name="servicosMoradia" value="agua" />
              Água encanada
            </label>

            <label>
              <input type="checkbox" name="servicosMoradia" value="energia" />
              Energia elétrica
            </label>

            <label>
              <input type="checkbox" name="servicosMoradia" value="esgoto" />
              Rede de esgoto
            </label>

            <label>
              <input type="checkbox" name="servicosMoradia" value="lixo" />
              Coleta de lixo
            </label>
          </div>
        </div>

        <div className="campo-condicoes">
          <label htmlFor="observacoesMoradia">
            Observações sobre a moradia
          </label>
          <textarea
            id="observacoesMoradia"
            name="observacoesMoradia"
            rows="3"
            placeholder="Registre outras informações relevantes..."
          />
        </div>
      </div>

      {/* ROTINA FAMILIAR */}
      <div className="condicoes-vida-bloco">
        <h3>Rotina familiar</h3>

        <div className="campo-condicoes">
          <label htmlFor="rotinaDiaria">Como é a rotina diária?</label>
          <textarea
            id="rotinaDiaria"
            name="rotinaDiaria"
            rows="4"
            placeholder="Descreva a rotina da criança ou do adolescente..."
          />
        </div>

        <div className="campo-condicoes">
          <label htmlFor="responsabilidades">
            Responsabilidades e tarefas no dia a dia
          </label>
          <textarea
            id="responsabilidades"
            name="responsabilidades"
            rows="3"
            placeholder="Informe se realiza tarefas ou possui responsabilidades em casa..."
          />
        </div>

        <div className="campo-condicoes">
          <label htmlFor="lazer">
            Atividades de lazer e convivência
          </label>
          <textarea
            id="lazer"
            name="lazer"
            rows="3"
            placeholder="Descreva brincadeiras, passeios e atividades de convivência..."
          />
        </div>
      </div>

      {/* VIDA ESCOLAR */}
      <div className="condicoes-vida-bloco">
        <h3>Vida escolar</h3>

        <div className="campo-condicoes">
          <span className="condicoes-vida-label">
            A criança ou o adolescente está frequentando a escola?
          </span>

          <div className="condicoes-opcoes">
            <label>
              <input
                type="radio"
                name="frequentaEscola"
                value="sim"
              />
              Sim
            </label>

            <label>
              <input
                type="radio"
                name="frequentaEscola"
                value="nao"
              />
              Não
            </label>
          </div>
        </div>

        <div className="condicoes-vida-grade">
          <div className="campo-condicoes">
            <label htmlFor="nomeEscola">Nome da escola</label>
            <input
              id="nomeEscola"
              name="nomeEscola"
              type="text"
              placeholder="Nome da instituição de ensino"
            />
          </div>

          <div className="campo-condicoes">
            <label htmlFor="anoEscolar">Ano ou série escolar</label>
            <input
              id="anoEscolar"
              name="anoEscolar"
              type="text"
              placeholder="Ex.: 6º ano"
            />
          </div>

          <div className="campo-condicoes">
            <label htmlFor="turnoEscolar">Turno escolar</label>
            <select
              id="turnoEscolar"
              name="turnoEscolar"
              defaultValue=""
            >
              <option value="">Selecione</option>
              <option value="manha">Manhã</option>
              <option value="tarde">Tarde</option>
              <option value="integral">Integral</option>
              <option value="noite">Noite</option>
            </select>
          </div>
        </div>

        <div className="campo-condicoes">
          <label htmlFor="frequenciaEscolar">
            Frequência e participação escolar
          </label>
          <textarea
            id="frequenciaEscolar"
            name="frequenciaEscolar"
            rows="3"
            placeholder="Registre informações sobre presença, faltas e participação..."
          />
        </div>

        <div className="campo-condicoes">
          <label htmlFor="dificuldadesEscolares">
            Dificuldades ou necessidades de apoio escolar
          </label>
          <textarea
            id="dificuldadesEscolares"
            name="dificuldadesEscolares"
            rows="3"
            placeholder="Registre dificuldades relatadas ou apoios necessários..."
          />
        </div>

        <div className="campo-condicoes">
          <label htmlFor="observacoesEscolares">
            Outras observações sobre a vida escolar
          </label>
          <textarea
            id="observacoesEscolares"
            name="observacoesEscolares"
            rows="3"
            placeholder="Informações complementares..."
          />
        </div>
      </div>
    </section>
  )
}

export default CondicoesDeVida
