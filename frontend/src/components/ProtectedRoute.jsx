import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoute({ perfilPermitido }) {
    const token = sessionStorage.getItem('token')
    const usuarioSalvo = sessionStorage.getItem('usuario')

    if (!token) {
        return <Navigate to="/login" replace />
    }

    let usuario = null

    try {
        usuario = usuarioSalvo ? JSON.parse(usuarioSalvo) : null
    } catch {
        sessionStorage.removeItem('usuario')
    }

    if (!usuario) {
        sessionStorage.removeItem('token')
        return <Navigate to="/login" replace />
    }

    const perfil = Number(usuario.perfil)

    const perfisPermitidos = Array.isArray(perfilPermitido)
        ? perfilPermitido
        : [perfilPermitido]

    if (
        perfilPermitido !== undefined &&
        !perfisPermitidos.includes(perfil)
    ) {
        return <Navigate to="/dashboard" replace />
    }

    return <Outlet />
}

export default ProtectedRoute
