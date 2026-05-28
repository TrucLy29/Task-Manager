# script.js

```javascript
let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || []

let currentFilter = 'all'

const input =
document.getElementById("taskInput")

const addBtn =
document.getElementById("addBtn")

const taskList =
document.getElementById("taskList")

const count =
document.getElementById("count")


addBtn.addEventListener(
'click',
addTask
)

input.addEventListener(
'keydown',
function(e){

if(e.key === "Enter"){
addTask()
}

}
)


function addTask(){

let text =
input.value.trim()

if(text === ""){
alert("Enter task")
return
}

tasks.push({

id: Date.now(),

text: text,

done: false

})

input.value = ""

render()

}


function render(){

taskList.innerHTML = ""

let filtered = tasks

if(currentFilter === "active"){

filtered =
tasks.filter(
t => !t.done
)

}

if(currentFilter === "done"){

filtered =
tasks.filter(
t => t.done
)

}

filtered.forEach(task => {

let li =
document.createElement("li")

if(task.done){

li.classList.add("done")

}

let taskText =
document.createElement("span")

taskText.textContent =
task.text


let actions =
document.createElement("div")

actions.className =
"actions"


let completeBtn =
document.createElement("button")

completeBtn.textContent =
"✓"

completeBtn.onclick =
() => toggleTask(task.id)



let editBtn =
document.createElement("button")

editBtn.textContent =
"Edit"

editBtn.onclick =
() => editTask(task.id)



let deleteBtn =
document.createElement("button")

deleteBtn.textContent =
"Delete"

deleteBtn.onclick =
() => deleteTask(task.id)



actions.append(
completeBtn,
editBtn,
deleteBtn
)

li.append(
taskText,
actions
)

taskList.append(li)

})

count.textContent =
tasks.length


localStorage.setItem(
"tasks",
JSON.stringify(tasks)
)

}


function toggleTask(id){

tasks = tasks.map(task =>

task.id === id
? {...task, done: !task.done}
: task

)

render()

}


function editTask(id){

let task =
tasks.find(
t => t.id === id
)

let newText =
prompt(
"Edit task:",
task.text
)

if(newText && newText.trim() !== ""){

task.text =
newText.trim()

render()

}

}


function deleteTask(id){

tasks =
tasks.filter(
task => task.id !== id
)

render()

}


function filterTask(type){

currentFilter = type

render()

}


render()
```
