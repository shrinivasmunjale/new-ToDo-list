const task =document.querySelector("#new-task");
const add= document.querySelector("#add")
const clear = document.querySelector("#clear");
const list = document.querySelector(".list");

const cencel = document.querySelector("#cancel");
const options = document.querySelector(".options");




add.addEventListener("click",()=>{
    const li = document.createElement("li")
    li.className="tasks"
    li.innerText =task.value;
    list.appendChild(li)
    task.value ="";

    const donebtn= document.createElement("button")
    donebtn.innerText= "Done";
    donebtn.className="done";
    
    donebtn.addEventListener("click", ()=>{
    li.style.textDecoration ="line-through";
});
// cancelr the task
const cancelbtn= document.createElement("button")
    cancelbtn.innerText= "cancel";
    cancelbtn.className="cancel";
    
    cancelbtn.addEventListener("click", ()=>{
    li.innerText="";
});


li.appendChild(donebtn)
li.appendChild(cancelbtn)


})



clear.addEventListener("click",()=>{
    list.innerText="";
})



