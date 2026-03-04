// importing useState hook from React to manage state
import { useState } from "react";

// importing css file for styling
import "./App.css";

// importing child component
import TaskItem from "./components/TaskItem";

function App() {

  /*
    STATE 1:
    newTask -> stores the current value typed in the input box
  */
  const [newTask, setNewTask] = useState("");

  /*
    STATE 2:
    myTasks -> stores the list of pending tasks
  */
  const [myTasks, setMyTasks] = useState([
    "Writing Notes",
    "Reading Book",
    "Attending Event",
  ]);

  /*
    STATE 3:
    completedTasks -> stores finished tasks
  */
  const [completedTasks, setCompletedTasks] = useState([]);

  /*
    FUNCTION: handleInput
    Purpose:
    Updates the input value whenever user types something
  */
  function handleInput(e) {
    const newValue = e.target.value;
    setNewTask(newValue);
  }

  /*
    FUNCTION: addTask
    Purpose:
    Adds the new task to the task list
  */
  function addTask() {
    if (newTask.trim() === "") return;

    setMyTasks((prevTasks) => [...prevTasks, newTask]);

    // clear input after adding task
    setNewTask("");
  }

  /*
    FUNCTION: deleteTask
    Purpose:
    Removes the task from the task list
  */
  function deleteTask(taskName) {
    const updatedTasks = myTasks.filter((task) => task !== taskName);
    setMyTasks(updatedTasks);
  }

  /*
    FUNCTION: completeTask
    Purpose:
    Moves a task from pending list → completed list
  */
  function completeTask(taskName) {

    // add task into completed list
    setCompletedTasks((prev) => [...prev, taskName]);

    // remove task from pending list
    const remainingTasks = myTasks.filter((task) => task !== taskName);
    setMyTasks(remainingTasks);
  }

  return (
    <div className="main-body">

      <div className="todolist-body">

        {/* Application Heading */}
        <h1 className="title">React To-Do List</h1>

        {/* Input Section */}
        <div className="todo-task-input-div">

          {/* Input box */}
          <input
            type="text"
            placeholder="Enter your task..."
            className="form-control"
            value={newTask}
            onChange={handleInput}
          />

          {/* Add Button */}
          <button className="btn btn-primary" onClick={addTask}>
            Add Task
          </button>
        </div>

        {/* Pending Tasks Section */}
        <h5 className="section-title">Tasks To Be Completed</h5>

        <ul className="unord-edit">
          {myTasks.map((task, index) => (
            <TaskItem
              key={index}
              taskName={task}
              deleteTask={deleteTask}
              completeTask={completeTask}
            />
          ))}
        </ul>

        <hr />

        {/* Completed Tasks Section */}
        <h5 className="section-title">Completed Tasks</h5>

        <ul className="unord-edit">
          {completedTasks.map((task, index) => (
            <li key={index} className="completed-task">
              ✔ {task}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;