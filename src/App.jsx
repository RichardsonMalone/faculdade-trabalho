import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ListaAlunos from "./components/ListaAlunos";

function App() {
  const [mensagem, setMensagem] = useState("");
  const [alerta, setAlerta] = useState(null);

  const handleClick = () => {
    setMensagem("Você clicou no botão!");
  };

  return (
    <div className="container">
      <Header/>

      <main>
        <h2>Bem-vindo, Malone!</h2>
        <button
          onClick={handleClick}
        >
          Você clicou
        </button>

        {mensagem && <p>{mensagem}</p>}

        {alerta === "verde" && (
          <div className="green" > {

          }
             Ação concluída com sucesso!
          </div>
        )}
        {alerta === "vermelho" && (
          <div className="red">
             Algo deu errado!
          </div>
        )}
        <div>
          <button
            onClick={() => setAlerta("verde")}
          >
            Sucesso
          </button>
          <button
            onClick={() => setAlerta("vermelho")}
          >
            Erro
          </button>
        </div>
        <ListaAlunos />
      </main>

      <Footer />
    </div>
  );
}

export default App;
