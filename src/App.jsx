import { useState, useEffect } from "react";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { gamesData } from "./data/games";
import "./App.css";
import { GameCard } from "./components/GameCard";

function App() {

  const [favoritos, setFavoritos] = useState([]);
  const [proMode, setProMode] = useState(false);
  const [pagina, setPagina] = useState("home");

  // carregar favoritos
  useEffect(() => {
    const salvos = JSON.parse(localStorage.getItem("favoritos")) || [];
    setFavoritos(salvos);
  }, []);

  // salvar favoritos
  useEffect(() => {
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
  }, [favoritos]);

  function toggleFavorito(id) {
    if (favoritos.includes(id)) {
      setFavoritos(favoritos.filter(f => f !== id));
    } else {
      setFavoritos([...favoritos, id]);
    }
  }

  // jogos que vão aparecer na tela
  const jogosMostrar =
    pagina === "home"
      ? gamesData
      : gamesData.filter(g => favoritos.includes(g.id));

  return (
    <div className={`nexor-app ${proMode ? "pro-mode" : ""}`}>

      <Sidebar favoritos={favoritos} setPagina={setPagina} />

      <main className="nexor-main">

        <Header setProMode={setProMode} />

        <div className="nexor-content">

          <h2 className="section-title">
            {pagina === "home" ? "Jogos Recentes" : "Meus Jogos"}
          </h2>

          <div className="nexor-grid">

            {jogosMostrar.map((g) => (
              <GameCard
                key={g.id}
                {...g}
                favorito={favoritos.includes(g.id)}
                toggleFavorito={toggleFavorito}
              />
            ))}

          </div>

        </div>

      </main>

    </div>
  );
}

export default App;