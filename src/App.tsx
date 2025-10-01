import styles from "./app.module.css";

import { WORDS } from "./utils/word";
import type { Challenge } from "././utils/word";

import { Tip } from "./components/Tip";
import { Button } from "./components/Button";
import { Input } from "./components/Input";
import { Letter } from "./components/Letter";
import { Header } from "./components/Header";
import { LettersUsed } from "./components/LettersUsed";
import { useEffect, useState } from "react";

function App() {
  const [attempts, setAttempts] = useState(0);
  const [letter, setLetter] = useState("");
  const [challenge, setChallenge] = useState<Challenge | null>(null);

  function handleRestartGame() {
    alert("Reiniciar jogo!");
  }

  function starGame() {
    const index = Math.floor(Math.random() * WORDS.length);
    const randowWord = WORDS[index];
    setChallenge(randowWord);

    setAttempts(0);
    setLetter("");
  }

  useEffect(() => {
    starGame();
  }, []);

  return (
    <div className={styles.container}>
      <main>
        <Header current={attempts} max={10} onRestart={handleRestartGame} />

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

        <LettersUsed />
      </main>
    </div>
  );
}

export default App;
