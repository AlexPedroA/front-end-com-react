import "./index.css";
import { Link, useLocation } from "react-router-dom";
import usuarioService from "../../services/usuario-service";
export function Menu() {
   
    const logout = () => {
        usuarioService.sairDoSistema();
    };

    if(useLocation().pathname === "/login"){
    return null;
}

    return(
     <ul className="menu">
        <li><Link to="/">Tela Inicial</Link></li>
        <li><Link to="/clientes">Clientes</Link></li>
        <li><Link to="/produtos">Produtos</Link></li>
        <li><Link onClick={logout}>Sair</Link></li>
     </ul>   
    ) 
}