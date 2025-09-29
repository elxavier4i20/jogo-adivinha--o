import styles from "./app.module.css";

import { Tip } from "./components/Header/Tip";
import { Header } from "./components/Header";

function App() {
  function handleRestartGame() {
    alert("Reiniciar jogo!");
  }

  return (
    <div className={styles.container}>
      <main>
        <Header current={5} max={10} onRestart={handleRestartGame} />

        <Tip tip="Uma das linguagem de programação mais dinâmica" />
      </main>
    </div>
  );
}

export default App;
