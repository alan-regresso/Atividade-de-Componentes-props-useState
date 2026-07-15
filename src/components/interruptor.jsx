import {useState} from "react";

function Interruptor() {
  const [status, setLigado] = useState(false);

  return (
    <div>
      <p>{status ? "Ligado" : "Desligado"}</p>

      <button onClick={() => setLigado(!status)}>
        Alternar
      </button>
    </div>
  );
}
export default Interruptor;