import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Cadastro from './pages/Cadastro';
import ResetSenha from './pages/ResetSenha';
import './styles/form.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/reset-senha" element={<ResetSenha />} />
      </Routes>
    </Router>
  );
}

export default App;