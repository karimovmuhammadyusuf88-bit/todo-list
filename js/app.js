const formCreate = document.getElementById('form-create')
const formEdit = document.getElementById('form-edit')
const listGroupTodo = document.getElementById('list-group-todo')
// const messageCreate = document.getElementById('message-create')
const time = document.getElementById('time')
const modal = document.getElementById('modal')
const overlay = document.getElementById('overlay')
/* time elements */
const fullDay = document.getElementById('full-day')
const hourEl = document.getElementById('hour')
const minuteEl = document.getElementById('minute')
const secondEl = document.getElementById('second')
const closeEl = document.getElementById('close')


let todos = JSON.parse(localStorage.getItem('todos')) ? JSON.parse(localStorage.getItem('todos')) : []
let editIndex = null;
if (todos.length) showTodos()

function setTodos() {
    localStorage.setItem('todos', JSON.stringify(todos))
}



function getTime() {
    const now = new Date()
    const data = now.getDate() < 10 ? '0' + now.getDate() : now.getDate()
    const month = now.getMonth() < 10 ? '0' + (now.getMonth() + 1) : now.getMonth()
    const year = now.getFullYear()

    const hour = now.getHours() < 10 ? '0' + now.getHours() : now.getHours()
    const minute = now.getMinutes() < 10 ? '0' + now.getMinutes() : now.getMinutes()
    const second = now.getSeconds() < 10 ? '0' + now.getSeconds() : now.getSeconds()

    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];
    const month_title = now.getMonth()
    fullDay.textContent = `${data} ${months[month_title]}, ${year} `


    hourEl.textContent = hour
    minuteEl.textContent = minute
    secondEl.textContent = second


    return (`${hour}:${minute}, ${data}.${month}.${year}`);

}

setInterval(getTime, 1000)


function showTodos() {
    const todos = JSON.parse(localStorage.getItem('todos'))
    listGroupTodo.innerHTML = ''

    todos.forEach((item, i) => {
        listGroupTodo.innerHTML += `
        <li class="list-group-item d-flex justify-content-between">
            ${item.text}
       <div class="todo-icons">
         <span class="opacity-50 me-2">${item.time}</span>
         <img src="img/edit.svg" alt="edit icon" width="25" height="25" onclick="editTodo(${i})">
         <img src="img/delete.svg" alt="delete icon" width="25" height="25" onclick="deleteTodo(${i})">
       </div>
     </li>
     `
    });
}



function showMessage(where, message) {
    document.getElementById(`${where}`).textContent = message
    setTimeout(() => {
        document.getElementById(`${where}`).textContent = ''

    }, 2500);
}







formCreate.addEventListener("submit", (e) => {
    e.preventDefault()
    const todoText = formCreate['input-create'].value.trim()
    formCreate.reset()

    if (todoText.length) {
        todos.push({ text: todoText, time: getTime(), completed: false })
        setTodos()
        showTodos();

    } else {
        showMessage('message-create', 'Please Enter Some Text...')
    }
})

// let editIndex = null;

window.editTodo = function(index){

    modal.classList.remove("hidden");
    overlay.classList.remove("hidden");

    formEdit["input-edit"].value = todos[index].text;

    editIndex = index;
}
closeEl.addEventListener("click", () => {
    modal.classList.add("hidden");
    overlay.classList.add("hidden");
});

overlay.addEventListener("click", () => {
    modal.classList.add("hidden");
    overlay.classList.add("hidden");
});


formEdit.addEventListener("submit", (e) => {

    e.preventDefault();

    const newText = formEdit["input-edit"].value.trim();

    if(newText.length){

        todos[editIndex].text = newText;
        todos[editIndex].time = getTime();

        setTodos();
        showTodos();

        modal.classList.add("hidden");
        overlay.classList.add("hidden");

        formEdit.reset();

        editIndex = null;
    }

});

window.deleteTodo = function(index){
    todos.splice(index,1);

    setTodos();
    showTodos();
}