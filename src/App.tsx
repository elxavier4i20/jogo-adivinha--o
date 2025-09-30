import styles from "./app.module.css";

import { Tip } from "./components/Header/Tip";
import { Button } from "./components/Button";
import { Input } from "./components/Input";
import { Letter } from "./components/Header/Letter";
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

        <div className={styles.word}>
          <Letter value="R" />
          <Letter value="e" />
          <Letter value="a" />
          <Letter value="c" />
          <Letter value="t" />
        </div>

        <h4>Palpite</h4>

        <div className={styles.guess}>
          <Input autoFocus maxLength={1} placeholder="?" />
          <Button title="Confirmar" />
        </div>
      </main>
    </div>
  );
}

export default App;
