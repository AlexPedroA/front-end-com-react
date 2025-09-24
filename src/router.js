import Login from "./pages/login";
import Home from "./pages/home";
import Clientes from "./pages/clientes";
import Produtos from "./pages/produtos";
import NotFound from "./pages/notFound";
import {Menu} from "./components/menu";
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function Router(){

    return (
        <BrowserRouter>
        {/* menu */}
        <Menu />
      
<Routes>
     <Route path="/login" element={<Login />} />
     <Route path="/" element={<Home />} />
     <Route path="/clientes" element={<Clientes />} />
     <Route path="/produtos" element={<Produtos />} />
     <Route path="*" element={<NotFound />} />
</Routes>
</BrowserRouter>
)
}
