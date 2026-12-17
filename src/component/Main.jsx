
import React from 'react'
import TodoCard from './TodoCard'

const Main = ({ todos, filter, dispatch, updateStatus, editTodo, deleteTodo }) => {

  return (
    <div className="main">

      <div className="top-bar">
        <h2>My Todos</h2>

        <div>
          <label>Status Filter: </label>

          <select
            value={filter}
            onChange={(e) =>
              dispatch({
                type: "SET_FILTER",
                payload: e.target.value
              })
            }
          >
            <option value="all">All</option>
            <option value="Completed">Completed</option>
            <option value="Not Completed">Not Completed</option>
          </select>
        </div>
      </div>

      {todos.length === 0 ? (
        <h3 className="empty">Welcome to Todo App!</h3>
      ) : (
        <div className="todo-container">
          {todos.map((todo) => (
            <TodoCard
              key={todo.id}
              todo={todo}
              updateStatus={updateStatus}
              editTodo={editTodo}
              deleteTodo={deleteTodo}
            />
          ))}
        </div>
      )}

    </div>
  )
}

export default Main
