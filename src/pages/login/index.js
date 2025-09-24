import "./index.css"
import { useState } from "react";
import Swal from "sweetalert2";
import usuarioService from "../../services/usuario-service";

function Login(){
    //aqui cria o estado para armazenar email e senha 
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    //const autenticar, função que recebe uma função

    const autenticar = () => {
        // Se o email ou a senha estiverem em branco, quero mandar uma mensagem para o usuario informando que são obrigatorios.
        if(!email || !senha){
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Email e senha obrigatórios',
            });

            return;
        }
        // autentica de acordo com o backend 
        usuarioService
            .autenticar(email, senha)
            .then((response) => {
                const { token, usuario } = response.data;

                usuarioService.salvarToken(token);
                usuarioService.salvarUsuario(usuario);
               // Redireciona o usuario para a tela de Home.
                window.location.href = "/";

            })
            .catch(() => {
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Email ou senha inválidos!',
                });
            });
    };
    
    // Aqui que eu monto o HTML em formato JSX que vai ser renderizado na tela.
    return (
        <div className="caixa-login">

        {/*  Titulo da tela de login */}
        <div className="titulo-login">
            <h1>Login</h1>
        </div>

         {/* Grupo do email  */}
        <div className="grupo">
            <label for="email">E-mail:</label> <br/>
            <input id="email" value={email} onChange={(e) => setEmail(e.target.value)} type="text" placeholder="Digite seu e-mail"/>
        </div>

         {/* Grupo do senha */}
        <div className="grupo">
            <label for="senha">Senha:</label> <br/>
            <input id="senha" value={senha} onChange={(e) => setSenha(e.target.value)} type="password" placeholder="Digite sua senha"/>
        </div>

        {/*  Link para recuperar a senha  */}
        <div className="esqueci-minha-senha">
            <a href="#">Esqueci minha senha</a>
  
        </div>

         {/* Botão de entrar */}
        <button id="btn-entrar" onClick={autenticar}>Entrar</button> 

    </div>
    );
}

export default Login;