import React from 'react'
import Todo from './Todo'

const TodoList = ({ todos, deleteTodo, completeTodo }) => {

  return (
    <>
      {todos.map((todo, idx) => (
        <React.Fragment key={idx}>
          {idx > 0 && <hr />}
          <Todo
            todo={todo}
            deleteTodo={deleteTodo}
            completeTodo={completeTodo}
          />
        </React.Fragment>
      ))}
    </>
  )
}

export default TodoList
