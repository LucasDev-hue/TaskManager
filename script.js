const inputTarefa = document.querySelector('inputTarefa')
const tarefas = document.querySelector('.tarefas')
const listaTarefas = document.querySelector('listaTarefas')

function adicionar() {
    let li = document.createElement('li')
    li.innerHTML = inputTarefa.value
    console.log(li.value)
}