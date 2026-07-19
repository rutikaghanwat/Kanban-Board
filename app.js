const todo=document.querySelector("#todo");
const progress=document.querySelector("#progress");
const done=document.querySelector("#done");
const addTaskBtn=document.querySelector("#addnewtask");
const toggleModalBtn=document.querySelector("#toggle-modal");
const modal=document.querySelector(".modal");
const modalBg=document.querySelector(".bg");


let tasksData={};
const tasks=document.querySelectorAll(".task");
const columns=[todo,progress,done];

let draggedElement=null;

function addTask(title,disc,column){
    const div=document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable","true");

    div.innerHTML=`<h2>${title}</h2>
        <p>${disc}</p>
        <button>Delete</button>`

    column.appendChild(div);
    
    div.addEventListener("drag",(e)=>{
        draggedElement=div;
    })

    const delBtn=div.querySelector("button");
    delBtn.addEventListener("click",()=>{
        div.remove();
        updateTaskCount();
    })
    return div;
}
function updateTaskCount(){
    columns.forEach(col=>{
        const tasks=col.querySelectorAll(".task");
        const count=col.querySelector(".right");
        tasksData[col.id]=Array.from(tasks).map(t=>{
            return{
                title:t.querySelector("h2").innerText,
                desc:t.querySelector("p").innerText
            }
        })
        localStorage.setItem("tasks",JSON.stringify(tasksData));
        count.innerText=tasks.length;
    })
}

if(localStorage.getItem("tasks")){
    const data=JSON.parse(localStorage.getItem("tasks"));
    for(const col in data){
        const column=document.querySelector(`#${col}`);

        data[col].forEach(task=>{
            addTask(task.title,task.desc,column);
        })
        const tasks=column.querySelectorAll(".task");
        const count=column.querySelector(".right");
        count.innerText=tasks.length;
    }

}

tasks.forEach(task=>{
    task.addEventListener("drag",(e)=>{
        draggedElement=task;
    })
})



function addDragEventsOnColumn(column){
    column.addEventListener("dragenter",(e)=>{
        e.preventDefault();
        column.classList.add("hover-over");
    })
    column.addEventListener("dragleave",(e)=>{
        e.preventDefault();
        column.classList.remove("hover-over");
    })

    column.addEventListener("dragover",(e)=>{
        e.preventDefault();
    })

    column.addEventListener("drop",(e)=>{
        e.preventDefault();
        column.appendChild(draggedElement);
        column.classList.remove("hover-over");

        updateTaskCount();
    })


}


addDragEventsOnColumn(todo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);

toggleModalBtn.addEventListener("click",()=>{
    modal.classList.toggle("active");
})

modalBg.addEventListener("click",()=>{
    modal.classList.remove("active");
})

addTaskBtn.addEventListener("click",()=>{
    const taskTitle=document.querySelector("#taskTitle").value;
    const taskDesc=document.querySelector("#taskDescript").value;
    addTask(taskTitle,taskDesc,todo);
    updateTaskCount();
    modal.classList.remove("active");

    document.querySelector("#taskTitle").value="";
    document.querySelector("#taskDescript").value="";
})
    // const template=<div draggable="true" class="task">
    //                 <h2>${taskTitle}</h2>
    //                 <p>${taskDesc}</p>
    //                 <button>Delete</button>
    //             </div>
    
    // todo.appendChild(template);





