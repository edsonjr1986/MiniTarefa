import React, { useState } from "react";
import "./App.css";

function App() {
  const [tarefa, setTarefa] = useState("");
  const [tarefas, setTarefas] = useState([]);

  const adicionarTarefa = () => {
    if (tarefa.trim() === "") return;
    setTarefas([...tarefas, { texto: tarefa, concluida: false }]);
    setTarefa("");
  };

  const alternarConclusao = (index) => {
    const novasTarefas = [...tarefas];
    novasTarefas[index].concluida = !novasTarefas[index].concluida;
    setTarefas(novasTarefas);
  };

  const removerTarefa = (index) => {
    const novasTarefas = tarefas.filter((_, i) => i !== index);
    setTarefas(novasTarefas);
  };

  return (
    <div className="app">
      <h1>Lista de Tarefas</h1>

      <div className="input-container">
        <input
          type="text"
          value={tarefa}
          onChange={(e) => setTarefa(e.target.value)}
          placeholder="Digite uma tarefa..."
          className="input-tarefa"
        />
        <button onClick={adicionarTarefa} className="btn-adicionar">
          Adicionar
        </button>
      </div>

      <ul className="lista-tarefas">
        {tarefas.map((t, index) => (
          <li
            key={index}
            className={`tarefa ${t.concluida ? "concluida" : ""}`}
            onClick={() => alternarConclusao(index)}
          >
            {t.texto}
            <button
              className="btn-remover"
              onClick={(e) => {
                e.stopPropagation();
                removerTarefa(index);
              }}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;