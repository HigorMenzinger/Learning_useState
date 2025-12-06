import { useState, type FormEvent } from "react";

import "./App.css";

interface ageProps {
  userName: string;
  birthYear: string | number;
  currentAge: string | number;
}

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [result, setResult] = useState<ageProps>();

  function calcular(event: FormEvent) {
  event.preventDefault();
  const currentYear = new Date().getFullYear();

  if (!name || !age) {
    return alert("Digite um nome e o ano em que você nasceu.");
  }

  if (!isNaN(Number(name))) {
    return alert("Erro: o nome não pode conter números.");
  }

  const birthYear = Number(age);

  if (isNaN(birthYear)) {
    return alert("Erro: o ano deve ser um número válido.");
  }

  const calculo = currentYear - birthYear;

  setResult({
    userName: name,
    birthYear: birthYear,
    currentAge: calculo,
  });

  setName("");
  setAge("");
}


  return (
    <main className="wrapper">
      <h1>Descubra sua idade</h1>
      <form className="form-container" onSubmit={calcular}>
        <label htmlFor="inputName">Digite seu nome</label>
        <input
          type="text"
          id="inputName"
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <label htmlFor="inputAge">Digite o ano em que nasceu</label>
        <input
          type="text"
          id="inputAge"
          className="input"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <button className="form-button" type="submit">
          Descobrir idade
        </button>
      </form>

      <section>
        {result && (
          <section className="result-wrapper">
            <h2>{`${result?.userName} voce provavelmente tem ${result?.currentAge} anos`}</h2>
          </section>
        )}
      </section>
    </main>
  );
}

export default App;
