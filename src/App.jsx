import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [speech, setSpeech] = useState(null);

  const handleTextReading = () => {
    if (text) {
      if (!isPlaying) {
        const utterance = new SpeechSynthesisUtterance(text);

        const voices = speechSynthesis.getVoices();
        const portugueseVoice = voices.find((voice) =>
          voice.lang.includes("pt")
        );

        if (portugueseVoice) {
          utterance.voice = portugueseVoice;
        }

        speechSynthesis.speak(utterance);
        setSpeech(utterance);
        setIsPlaying(true);
      } else {
        stopSpeech();
      }
    } else {
      alert("Digite primeiro um texto");
    }
  };

  const stopSpeech = () => {
    if (speech) {
      speechSynthesis.cancel();
      setSpeech(null);
      setIsPlaying(false);
    }
  };

  return (
    <div className="App">
      <div className="box">
        <h1>Leitor de texto</h1>
        <p>Digite o texto neste campo e clique em ler para ouvir</p>
        <textarea
          placeholder="Digite o texto.."
          onChange={(event) => {
            setText(event.target.value);
          }}
        />
        <div className="button-and-voice">
          {!isPlaying ? (
            <button onClick={handleTextReading}>Ler</button>
          ) : (
            <button onClick={stopSpeech}>Parar</button>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
