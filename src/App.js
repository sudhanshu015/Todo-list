// import logo from './logo.svg';
import './App.css';
import Header from './MyComponants/Header';
import Todos from './MyComponants/Todos';
import Footer from './MyComponants/Footer';
import React, { useState, useEffect, useEffectEvent } from 'react';
import AddTodo from './MyComponants/AddTodo';
1
function App() {
  let initTodo;
  if (localStorage.getItem('todos') === null) {
    initTodo = [];
  } else {
    initTodo = JSON.parse(localStorage.getItem('todos'));
  }
  const onDelete = (todo) => {
    console.log('i am ondelete of todo', todo);
    setTodos(
      todos.filter((e) => {
        return e !== todo;
      }),
    );
    localStorage.setItem('todos', JSON.stringify(todos));
  };

  const addTodo = (title, desc) => {
    console.log('i am adding todo', title, desc);
    let sno;
    if (todos.length == 0) {
      sno = 0;
    } else {
      sno = todos[todos.length - 1].sno + 1;
    }
    const mytodo = {
      sno: sno,
      title: title,
      desc: desc,
    };
    setTodos([...todos, mytodo]);
    console.log(mytodo);
  };
  const [todos, setTodos] = useState(initTodo);
  useEffect(() => {
        localStorage.setItem("todos",JSON.stringify(todos));
        
     }, [todos])
     
  return (
    <>
      <AddTodo addTodo={addTodo} />
      <Header title="My Todo list" searchBar={false} />
      <Todos todos={todos} onDelete={onDelete} />

      <Footer />
    </>
  );
}

export default App;
