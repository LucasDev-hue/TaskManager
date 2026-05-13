const addTask = document.querySelector('.addTask')
const taskScreen = document.querySelector('.taskScreen')

addTask.addEventListener('click', () => {
    taskScreen.classList.remove('taskScreen')
})