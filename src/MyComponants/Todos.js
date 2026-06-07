
import React from 'react'
import TodoItem from '../MyComponants/TodoItem';

const Todos = (props) => {
  let myStyle={
    minHeight:"70vh",
    margin:"18px auto"
  }
  return (
    <div className="container" style={myStyle}>
      <h3 className='my-3'>Todos List </h3>
      {props.todos.length===0 ? "no todos to display" :
      props.todos.map((todo) => {
        return(
        <div key={todo.sno}>
      <TodoItem todo={todo} onDelete={props.onDelete} />
      <hr />
    </div>
         )
      })
    }
  

    </div>
  )
}

export default Todos
