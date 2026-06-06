
import React from 'react'
import TodoItem from '../MyComponants/TodoItem';

const Todos = (props) => {
  return (
    <div>
      <h3 className='text-center'>Todos List </h3>
      {props.todos.length == 0 ? "no todos to display" :
      props.todos.map((todo) => {
        return <TodoItem todo={todo} key={todo.sno} onDelete={props.onDelete} />
      })
    }
  

    </div>
  )
}

export default Todos
