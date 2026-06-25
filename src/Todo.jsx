import { Delete, Edit2, Square, SquarePen } from "lucide-react";
import React, { useState } from "react";

function Todo() {
  const [activity, setActivity] = useState("");
  const [todo, setTodo] = useState([]);
  const [visible, setVisible] =useState(false)
  const [index, setIndex] =useState(null)

  const addTask = () => {
    const updatedTodo = [...todo, activity];
    setTodo(updatedTodo);
    setActivity("")
  };
  
 //delete task 

  const deleteTask =(index)=>{
    const updatedTodo =todo.filter((_, i)=> i!=index)
    setTodo(updatedTodo)
  }
  //start edit
   const editTodo= (i)=>{
     setVisible(true)
     setActivity(todo[i])
     setIndex(i)
   }

   //save edits
    const saveEdits =()=> {
      const currentTodo =[...todo]
       currentTodo[index] =activity
      setTodo(currentTodo);
      setActivity("")
      setVisible(false)
      setIndex(null)

    }

  return (
    <div className="bg-amber-300 p-2 rounded">
      <div className="flex justify-center items-center gap-1">
        <input
          type="text"
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
          className="bg-white text-gray-700 font-medium rounded text-start outline-0 text-lg p-1"
        />

       
      {
        visible ? <button
          onClick={saveEdits}
          className="bg-green-400 p-1.25 rounded text-white hover:bg-green-700 cursor-pointer active:scale-90 transition duration-75"
        >save  
        </button> :<button
          onClick={addTask}
          className="bg-green-400 p-1.25 rounded text-white hover:bg-green-700 cursor-pointer active:scale-90 transition duration-75"
        >Add
          
        </button>
      } 
       

      </div>

      <div>
        {todo.map((task, i) => {
          return (
            <div key={i} className="m-2  flex items-center  justify-between gap-2">


              <div className="flex gap-2 justify-center items-center">
                <div className="p-1 bg-green-500 w-5 h-5 rounded-full text-xs text-white flex justify-center items-center font-medium">
                {i + 1}
              </div>

              <div className="font-medium text-gray-900">{task}</div>
              </div>
              

              <div className="flex gap-2">
                
                {
                  visible ?
                  <Delete size={24} color="gray" />:<Delete size={24} color="red" onClick={()=>deleteTask(i)} className="hover:scale-110 active:scale-75 transition duration-100"/>
                }

                {
                  visible ? <SquarePen 
                    size={18} color="gray" />

                     :<SquarePen onClick={()=>editTodo(i)}  size={18} color="green" className="hover:scale-110  active:scale-75 transition duration-100 " />
                }
                  
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Todo;
