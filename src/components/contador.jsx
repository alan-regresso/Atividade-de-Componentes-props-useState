import {useState} from "react";
function Contador() {
  const [numero, setNum] = 0;
  return (
    <div>
      <p>{numero}</p>
      <button onClick={setNum(numero + 1)}>
        +1
      </button>
    </div>
  );
}
export default Contador;