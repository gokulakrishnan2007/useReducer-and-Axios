
import React, { useState } from 'react'

const Header = ({ addTodo }) => {
  const [todoName, setTodoName] = useState("")
  const [todoDesc, setTodoDesc] = useState("")

  const handleAdd = () => {
    if (todoName.trim() === "") {
      alert("Please enter Todo Name")
      return
    }

    addTodo({
      todoName,
      todoDesc
    })

    setTodoName("")
    setTodoDesc("")
  }

  return (
    <div className="header">
      <input
        type="text"
        placeholder="Todo Name"
        value={todoName}
        onChange={(e) => setTodoName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Todo Description"
        value={todoDesc}
        onChange={(e) => setTodoDesc(e.target.value)}
      />

      <button onClick={handleAdd}>Add Todo</button>
    </div>
  )
}

export default Header
