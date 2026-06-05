
import React from 'react'
import TodoItem from '../MyComponants/TodoItem';

const Todos = (props) => {
  return (
    <div>
      <h3 className='text-center'>Todos List </h3>
      {props.todos.map((todo) => {
        return <TodoItem todo={todo}  onDelete={props.onDelete}/>
      })}


    </div>
  )
}

export default Todos
