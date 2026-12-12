import { BrowserRouter, Route, Routes } from "react-router-dom";
import { NavBar } from "./components/NavBar";
import { Home } from "./pages/Home";
import { Rodape } from "./components/Rodape";
import { DetalheFilme } from "./pages/DetalheFilme";
import { Login } from "./pages/Login";
import { Sessoes } from "./pages/Sessoes";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from './components/ProtectedRoute';
import { ReservaAssentos }  from './pages/ReservaAssentos';
import MinhasReservas from './pages/MinhasReservas';

//  O BrowserRouter sempre tem que esta no topo porque ele controla qual pagina entra e sai
function App () {

  return (
  <BrowserRouter> 
  <AuthProvider>
    <NavBar />
    
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/filmes/:id" element={<DetalheFilme />} />
      <Route path="*" element={<Home />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/sessoes" element={<Sessoes />} />

      <Route path="/minhas-reservas" element={
      <ProtectedRoute><h1 className="container">Em breve</h1></ProtectedRoute>
      } />

      <Route path="/admin" element={
      <ProtectedRoute somenteAdmin><h1 className="container">Em breve</h1></ProtectedRoute>
      } />

      <Route path="/reservas/nova/:sessaoId" element={
      <ProtectedRoute><ReservaAssentos /></ProtectedRoute>
      } />
      </Routes>

      <Route path="/minhas-reservas" element={
      <ProtectedRoute><MinhasReservas /></ProtectedRoute>
      } />

    <Rodape />
    </AuthProvider>
  </BrowserRouter>

  
  );
}

export default App;
