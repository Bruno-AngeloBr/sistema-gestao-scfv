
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
    return (
        <main className="matricula-container">
            <h1>Matrícula</h1>

            <Identificacao />
            <Saude />
            <ComposicaoFamiliar />
            <CondicoesDeVida />
            <Desenvolvimento />
            <Expectativas />
            <ChecklistTecnico />
            <Atividades />
        </main>
    )
}

export default Matricula
