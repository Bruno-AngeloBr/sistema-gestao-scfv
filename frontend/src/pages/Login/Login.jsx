import './Login.css'

function Login() {
    return (
        <div className="login-page">

            <div className="login-container">

                <h1>Entrar</h1>

                <input
                    type="email"
                    placeholder="E-mail"
                />

                <input
                    type="password"
                    placeholder="Senha"
                />

                <button>
                    Entrar
                </button>

            </div>

        </div>
    )
}

export default Login