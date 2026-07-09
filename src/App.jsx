import { useState } from "react"
import Header from "./components/Header"
import TaskForm from "./components/TaskForm"
import TaskList from "./components/TaskList"
import TaskStats from "./components/TaskStats"

export default function App(){

  const [taskTitle, setTaskTitle] = useState("")
  const [tasks, setTasks] = useState([])

  function handleAddTask(){

    if(taskTitle.trim() === ""){
      return
    }

    const newTask = {
      id: Date.now(),
      title: taskTitle,
      completed: false
    }

    setTasks(prev => [newTask, ...prev])

    setTaskTitle("")
  }

  function handleCompleteTask(id){

    const updatedTasks = tasks.map(task => {

      if(task.id === id){
        return {
          ...task,
          completed: !task.completed
        }
      }

      return task

    })

    setTasks(updatedTasks)

  }

  function handleDeleteTask(id){

    const updatedTasks = tasks.filter(task => task.id !== id)

    setTasks(updatedTasks)

  }

  const completedTasks = tasks.filter(task => task.completed).length

  const pendingTasks = tasks.length - completedTasks

  return(

    <div style={styles.page}>

      <Header totalTasks={tasks.length}/>

      <main style={styles.main}>

        <TaskForm
          taskTitle={taskTitle}
          onTaskTitleChange={setTaskTitle}
          onAddTask={handleAddTask}
        />

        <TaskStats
          total={tasks.length}
          completed={completedTasks}
          pending={pendingTasks}
        />

        <TaskList
          tasks={tasks}
          onCompleteTask={handleCompleteTask}
          onDeleteTask={handleDeleteTask}
        />

      </main>

    </div>

  )

}

export const styles = {

    page:{
        minHeight:"100vh",
        background:"#0F172A",
        color:"#F8FAFC",
        padding:"40px 20px",
        display:"flex",
        flexDirection:"column",
        alignItems:"center",
        fontFamily:"Segoe UI"
    },

    main:{
        width:"100%",
        maxWidth:"700px",
        display:"flex",
        flexDirection:"column",
        gap:"20px"
    },

    header:{
        textAlign:"center",
        marginBottom:"30px"
    },

    title:{
        color: "#F8FAFC",
        margin:0,
        fontSize:"2rem",
        marginBottom: "15px"
    },

    subtitle:{
        color:"#2563EB"
    },

    form:{
        display:"flex",
        gap:"10px"
    },

    input:{
      flex:1,
      // width: "100%",
      padding:"12px",
      borderRadius:"8px",
      border:"1px solid #334155",
      background:"#1E293B",
      color:"white"
    },

    addBtn:{
        padding:"12px 18px",
        background:"#2563EB",
        color:"white",
        border:"none",
        borderRadius:"8px",
        cursor:"pointer"
    },

    stats:{
        display:"flex",
        justifyContent:"space-between",
        background:"#1E293B",
        padding:"18px",
        borderRadius:"10px"
    },

    list:{
        display:"flex",
        flexDirection:"column",
        gap:"15px"
    },

    empty:{
        background:"#1E293B",
        padding:"40px",
        borderRadius:"10px",
        textAlign:"center",
        color:"#94A3B8"
    },

    taskCard:{
        background:"#1E293B",
        padding:"20px",
        borderRadius:"10px",
        display:"flex",
        justifyContent:"space-between",
        alignItems:"flex-start",
        gap: "20px"
    },

    taskTitle:{
      fontWeight:"bold",
      wordBreak:"break-word",
      overflowWrap:"break-word"
    },

    completedTask:{
        textDecoration:"line-through",
        color:"#22C55E"
    },

    status:{
        fontSize:".9rem",
        color:"#94A3B8",
        marginTop:"6px"
    },

    btnGroup:{
        display:"flex",
        gap:"10px",
        flexShrink: 0
    },

    completeBtn:{
        background:"#15803D",
        color:"white",
        border:"none",
        padding:"8px 12px",
        borderRadius:"6px",
        cursor:"pointer"
    },

    deleteBtn:{
        background:"#B91C1C",
        color:"white",
        border:"none",
        padding:"8px 12px",
        borderRadius:"6px",
        cursor:"pointer"
    }

}