// import logo from './logo.svg';
import './App.css';
import Header from './MyComponants/Header';
import Todos from './MyComponants/Todos';
import Footer from './MyComponants/Footer';
import React, { useState } from 'react';
import AddTodo from './MyComponants/AddTodo';

function App() {

  const onDelete=(todo)=>{
    console.log("i am ondelete of todo", todo)
    setTodos(todos.filter((e)=>{
  return e!==todo;
    }));
  }

  const addTodo=(title,desc)=>{
    console.log("i am adding todo",title,desc);
    let sno=todos[todos.length-1].sno+1;
    const mytodo={
      sno:sno,
      title:title,
      desc:desc,


    }
    conso
  }
  const [todos, setTodos] = useState([
    {
      sno: 1,
      title: "Go to the market",
      desc: "you need to go to the market to get this job done"
    },
    {
      sno: 2,
      title: "Go to the mall",
      desc: "you need to go to the market to get this job done2"
    },
    {
      sno: 3,
      title: "Go to the ghat",
      desc: "you need to go to the market to get this job done3"
    }
  ]);
  return (
    <>
   <AddTodo addTodo={addTodo}/>
   <Header title="My Todo list"  searchBar={false} />
   <Todos todos={todos} onDelete={onDelete}/>
   
   <Footer/>
    </>
  );
}

export default App;
