import { useState } from "react"

function ToDo() {
    const [task, setTask] = useState("");
    const [taskLIst, setTaskList] = useState([]);



    const handaleChange = (event) => {
        setTask(event.target.value)
    }

    const handaleSubmit = () => {
        if (task === "") {
            alert("Please add your task");
            return;

        }
        setTaskList([...taskLIst, task]);
        setTask("")
    }

    const handaleDelete = (e) => {
        const deleteTask = Number(e.target.id);

        let newTask = taskLIst.filter((_, index) => index !== deleteTask)
        setTaskList(newTask)
    }
    return (
        <>
            <h2>TO DO LIST</h2>
            <div className="toDoContainer">
                <div>
                    <input type="text" name="task" value={task} onChange={handaleChange} placeholder="Write Your Task" />
                </div>
                <div>
                    <button onClick={handaleSubmit}>Add Task</button>
                </div>
            </div>

            {
                taskLIst && taskLIst.map((item, index) => {
                    return <div key={index} className="taskList">
                        <h3>{item}</h3>
                        <button className="deleteButton" onClick={handaleDelete}>Delete</button>
                    </div>


                })
            }

        </>
    )

}

export default ToDo