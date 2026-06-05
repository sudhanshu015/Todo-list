// import logo from './logo.svg';
import './App.css';
import Header from './MyComponants/Header';
import Todos from './MyComponants/Todos';
import Footer from './MyComponants/Footer';

function App() {
  let todos =[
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
  ]
  return (
    <>
  
   <Header title="My Todo list"  searchBar={false} />
   <Todos todos={todos}/>
   
   <Footer/>
    </>
  );
}

export default App;
