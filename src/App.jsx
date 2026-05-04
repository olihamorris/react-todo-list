import { useState } from "react"

export default function App() {
  const [newItem, setNewItem] = useState("")
  const [todos, setTodos] = useState([])

  function addItem() {
    if (newItem === "") return
    setTodos([...todos, newItem])
    setNewItem("")
  }

  function deleteItem(index) {
    setTodos(todos.filter((_, i) => i !== index))
  }

  return (
    <>
      <h1>New Item</h1>
      <input
        value={newItem}
        onChange={e => setNewItem(e.target.value)}
        type="text"
        id="item"
      />
      <button onClick={addItem}>Add</button>

      <h1>Todo List</h1>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => deleteItem(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}