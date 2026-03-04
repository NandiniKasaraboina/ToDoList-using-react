import React from "react";

/*
  TaskItem Component

  This component represents a single task row.

  Props received:
  taskName -> name of the task
  deleteTask -> function to delete task
  completeTask -> function to mark task complete
*/

function TaskItem({ taskName, deleteTask, completeTask }) {
  return (
    <li className="task">

      {/* Task Name */}
      <span>{taskName}</span>

      {/* Buttons */}
      <div className="buttons-edit">
        <button className="btn btn-success" onClick={() => completeTask(taskName)}>Complete
        </button>

        {/* Delete Button */}
        <button
          className="btn btn-danger"
          onClick={() => deleteTask(taskName)}
        >
          Delete
        </button>

      </div>

    </li>
  );
}

export default TaskItem;