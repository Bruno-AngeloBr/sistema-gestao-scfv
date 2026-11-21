import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom'

import Login from './pages/Login/Login'
import Dashboard from './pages/Dashboard/Dashboard'

import MainLayout from './layouts/MainLayout'

import Matricula from './pages/Matricula/Matricula'
import Alunos from './pages/Alunos/Alunos'
import Chamada from './pages/Chamada/Chamada'
import Relatorios from './pages/Relatorios/Relatorios'
import Declaracoes from './pages/Declaracoes/Declaracoes'
import Evolucao from './pages/Evolucao/Evolucao'
import Desligamento from './pages/Desligamento/Desligamento'
import Usuarios from './pages/Usuarios/Usuarios'
import Creditos from './pages/Creditos/Creditos'
import Turmas from './pages/Turmas/Turmas'
import ProtectedRoute from './components/ProtectedRoute'
import VisualizarMatricula from './pages/Alunos/VisualizarMatricula'
import RelatorioFrequencia from './pages/Chamada/RelatorioFrequencia'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route element={<ProtectedRoute />}>
                    <Route element={<MainLayout />}>
                        <Route
                            path="/dashboard"
                            element={<Dashboard />}
                        />

                        <Route
                            path="/matricula"
                            element={<Matricula />}
                        />

                        <Route
                            path="/alunos"
                            element={<Alunos />}
                        />

                        <Route
                            path="/alunos/:id"
                            element={<VisualizarMatricula />}
                        />

                        <Route
                            path="/alunos/:id/editar"
                            element={<Matricula />}
                        />

                        <Route
                            path="/chamada"
                            element={<Chamada />}
                        />

                        <Route
                            path="/relatorio-frequencia"
                            element={<RelatorioFrequencia />}
                        />

                        <Route
                            path="/relatorios"
                            element={<Relatorios />}
                        />

                        <Route
                            path="/declaracoes"
                            element={<Declaracoes />}
                        />

                        <Route
                            path="/evolucao"
                            element={<Evolucao />}
                        />

                        <Route
                            path="/desligamento"
                            element={<Desligamento />}
                        />

                        <Route element={<ProtectedRoute perfilPermitido={1} />}>
                            <Route
                                path="/usuarios"
                                element={<Usuarios />}
                            />
                        </Route>

                        <Route
                            path="/turmas"
                            element={<Turmas />}
                        />

                        <Route
                            path="/creditos"
                            element={<Creditos />}
                        />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App