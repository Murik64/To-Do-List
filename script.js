const todoInput = document.querySelector('.todo__input');
const todoButton = document.querySelector('.todo__button');
const todoList = document.querySelector('.todo__list');



todoButton.addEventListener('click', () => {
    addTask();
});

todoList.addEventListener('click', (e) => {
    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked');
        saveData();
    } else if (e.target.tagName === 'SPAN') {
        e.target.parentElement.remove();
        saveData();
    }
})


function addTask() {
    if (todoInput.value === '') {
        alert('Please enter a task');
    } else {
        let li = document.createElement('li');
        li.innerText = todoInput.value;
        todoList.appendChild(li);
        let span = document.createElement('span');
        span.innerText = '\u00d7';
        li.appendChild(span);
    }
    todoInput.value = '';
    saveData();
}

function saveData() {
    localStorage.setItem('data', todoList.innerHTML);
}

function showData() {
    todoList.innerHTML = localStorage.getItem('data')
}

    showData();