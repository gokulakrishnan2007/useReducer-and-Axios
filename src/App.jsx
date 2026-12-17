
import React, { useEffect, useReducer } from "react";
import axios from "axios";
import Header from "./component/Header";
import Main from "./component/Main";
import Reducer from "./assets/reducers/Reducer";
import './App.css'

const API_URL = "https://6aa188812703577aa1e3c4fa.mockapi.io/api/Users"
const App = () => {
  const initialState = {
    todos: [],
    filter: "all"
  }
  const [state, dispatch] = useReducer(Reducer, initialState)
  const getTodos = async () => {
    try {
      const response = await axios.get(API_URL)
      dispatch({
        type: "GET_TODOS",
        payload: response.data
      })

    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    getTodos()
  }, [])
  const addTodo = async (todoData) => {
    try {
      const response = await axios.post(API_URL, {
        todoName: todoData.todoName,
        todoDesc: todoData.todoDesc,
        status: "Not Completed"
      })
      dispatch({
        type: "ADD_TODO",
        payload: response.data
      })
    } catch (error) {
      console.log(error)
    }
  }

  
  const updateStatus = async (todoData) => {
    try {
      await axios.put(`${API_URL}/${todoData.todoId}`, {
        status: todoData.todoStatus
      })

      dispatch({
        type: "UPDATE_STATUS",
        payload: todoData
      })

    } catch (error) {
      console.log(error)
    }
  }

  const editTodo = async (todoData) => {
    try {
      await axios.put(`${API_URL}/${todoData.todoId}`, {
        todoName: todoData.newName,
        todoDesc: todoData.newDesc
      })

      dispatch({
        type: "EDIT_TODO",
        payload: todoData
      })

    } catch (error) {
      console.log(error)
    }
  }
  const deleteTodo = async (todoId) => {
    try {
      await axios.delete(`${API_URL}/${todoId}`)

      dispatch({
        type: "DELETE_TODO",
        payload: todoId
      })

    } catch (error) {
      console.log(error)
    }
  }
  const filteredTodos = state.filter === "all"
    ? state.todos
    : state.todos.filter((todo) => todo.status === state.filter)

  return (
    <div className="container">
      <h1>My Todo</h1>
      <Header addTodo={addTodo} />
      <Main
        todos={filteredTodos}
        filter={state.filter}
        dispatch={dispatch}
        updateStatus={updateStatus}
        editTodo={editTodo}
        deleteTodo={deleteTodo}
      />

    </div>
  )
}

export default App
