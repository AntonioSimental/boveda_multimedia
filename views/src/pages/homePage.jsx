import Container from "../components/container";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlusSquare, faTrash, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect } from "react";
import "../styles/homePage.css";

export default function HomePage() {
  const [cardState, setCard] = useState(false);
  const [valor, setValor] = useState("");
  const [task, setTask] = useState({
    title: "",
    description: "",
    limitDate: "",
    priority: "",
  });
  const [taskList, setTaskList] = useState([]);

  const showList = async () => {
    const tasksList = await window.Tasks.showTasks();
    setTaskList(tasksList);
  };

  useEffect(() => {
    showList();
  }, []);

  const createTask = async () => {
    await window.Tasks.saveTask(task);
  };

  const submit = async (e) => {
    await e.preventDefault();
    await showList();
    setCard(!cardState);
  };

  return (
    <Container align="center" theme="#444">
      <div className="button__container">
        <h2 className="title__home">Actividades pendientes</h2>
        <button onClick={() => setCard(true)} className="button__add">
          <FontAwesomeIcon icon={faPlusSquare} />
          Añadir
        </button>
      </div>
      <div className="task__container">
        <div className="task__title task__title--green">
          <h2>Prioridad Baja</h2>
        </div>
        <div className="tasks__container">
          {taskList.map((task, index) => {
            if (task.priority == "Baja") {
              return (
                <div key={index} className="task__card">
                  <h2>{task.title}</h2>
                  <p>{task.description}</p>
                </div>
              );
            }
          })}
        </div>
      </div>

      <div className="task__container">
        <div className="task__title task__title--yellow">
          <h2>Prioridad Media</h2>
        </div>
        <div className="tasks__container">
          {taskList.map((task, index) => {
            if (task.priority == "Media") {
              return (
                <div key={index} className="task__card task__container--yellow">
                  <h2>{task.title}</h2>
                  <p>{task.description}</p>
                </div>
              );
            }
          })}
        </div>
      </div>

      <div className="task__container">
        <div className="task__title task__title--red">
          <h2>Prioridad Alta</h2>
        </div>
        <div className="tasks__container">
          {taskList.map((task, index) => {
            if (task.priority == "Alta") {
              return (
                <div key={index} className="task__card task__container--red">
                  <h2>{task.title}</h2>
                  <p>{task.description}</p>
                </div>
              );
            }
          })}
        </div>
      </div>

      {cardState && (
        <div className="add-interface__container">
          <div className="add__card">
            <h2 className="add__title">Añadir actividad<FontAwesomeIcon icon={faArrowRight} /></h2>
            <form className="add__form" action="" onSubmit={submit}>
              <div className="add__info">
                <input
                  className="input__form"
                  type="text"
                  placeholder="Nombre"
                  onChange={(e) => setTask({ ...task, title: e.target.value })}
                />
                <textarea
                  className="input__form"
                  name=""
                  id=""
                  placeholder="Description"
                  onChange={(e) =>
                    setTask({ ...task, description: e.target.value })
                  }
                ></textarea>
                <input
                  className="input__form"
                  type="date"
                  onChange={(e) =>
                    setTask({ ...task, limitDate: e.target.value })
                  }
                />
                <select
                  className={`input__form Elige ${valor}`}
                  name="Prioridad"
                  onChange={(e) => {
                    setTask({ ...task, priority: e.target.value });
                    setValor(e.target.value);
                  }}
                >
                  <option value="Chose">Elije la prioridad</option>
                  <option value="Baja">Baja</option>
                  <option value="Media">Media</option>
                  <option value="Alta">Alta</option>
                </select>
              </div>
              <input
                onClick={() => {
                  createTask();
                  setValor("");
                }}
                className="input__form input__submit"
                type="submit"
                value="Guardar"
              />
            </form>
            <button
              onClick={() => {
                setCard(!cardState);
                setValor("");
              }}
              className="cancel__button"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </Container>
  );
}