import { useEffect, useState } from 'react'

function App() {
  const [todos,setTodos] = useState([]);
  const [task,setTask] = useState('');

  const [editTask,setEditTask] = useState('');


  const addTodo = () => {
    if(task.trim() == "") return;
    const newTask = { text: task, id: Date.now(), completed: false, edit: false };
    setTodos([newTask,...todos]);
    setTask('');
  }
  const editStart = (todo) => {
    setTodos(todos.map(t=> todo.id == t.id ? {...t,edit : true}: t));
    setEditTask(todo.text);
    console.log(todo.edit);
    
  }

  const editTodo = (id) => {
    if(!editTask) return;
    setTodos(todos.map(todo => todo.id == id ? {...todo, text:editTask , edit:false }:todo));
    setEditTask('');
  }
    const editCancel = (id) => {
    setTodos(todos.map((t)=> id == t.id ? {...t,edit: false}: t));
    setEditTask('');
  }


  const deleteTodo = (id) => {
    setTodos(todos.filter((todo)=> todo.id !== id))
   
    
  }
  const completeTodo = (id) => {
    setTodos(todos.map(todo=> todo.id == id ? {...todo, completed: !todo.completed }: todo))
  }

  useEffect(() => {
    
    const item = JSON.parse(localStorage.getItem("todos"));
    if(item && item.length){
      setTodos(item);
    }
  
  }, [])
  useEffect(() => {
    
    localStorage.setItem("todos", JSON.stringify(todos))
  
  }, [todos])
  



  return (
    <>
      <div className='w-full h-screen bg-gray-200 text-center flex flex-col justify-center items-center '>
        <h1 className='font-bold text-2xl mx-2 '>Todo App</h1>
        {/* Container */}
        <div className='w-xl max-h-80 bg-blue-200 rounded-xl p-2.5'>
          {/* Input & Add button */}
          <div className='mt-10' >
            <input type="text" value={task} onChange={(e)=>setTask(e.target.value)} placeholder='Add Todo...' className='bg-white px-2 py-1 rounded-l-lg' />
            <button onClick={addTodo} className='bg-green-500 px-2 py-1 rounded-r-lg' >Add</button>
          </div>

          {/* Todo List */}
        {
          todos.map((todo)=>(
            todo.edit?
            <div key={todo.id}  className='flex justify-center mt-10'>
                <input type="text" value={editTask} onChange={(e)=> setEditTask(e.target.value)} />
                <button onClick={()=>editTodo(todo.id)} className='ml-4 bg-blue-500 rounded-lg px-2 py-1'>Save</button>
                <button onClick={()=>editCancel(todo.id)} className='mx-2 bg-red-400 rounded-lg px-2 py-1'>Cancel</button>  
              </div> 
              :
            <div key={todo.id}  className='flex justify-center mt-10'>
              <p style={todo.completed ? { textDecoration: 'line-through', opacity: 0.7 } : { textDecoration: 'none' }}>{todo.text}</p>
              <button onClick={()=>editStart(todo)} className='ml-4 bg-blue-500 rounded-lg px-2 py-1'>Edit</button>
              <button onClick={()=>deleteTodo(todo.id)} className='mx-2 bg-red-400 rounded-lg px-2 py-1'>Delete</button>
              <button onClick={()=>completeTodo(todo.id)} className='mx-2 bg-green-400 rounded-lg px-2 py-1'>Completed</button>
              </div>
          ))
        
        }
          

        </div>
      </div>
    </>
  )
}

export default App
