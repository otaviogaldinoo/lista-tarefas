const tarefaDigitada = document.getElementById('tarefa-digitada')
const btnCriarTarefa = document.getElementById('criar-tarefa')
const listaTarefas = document.querySelector('.lista-tarefas')
const inicial = document.querySelector('.inicial')
const tarefaTemplate = document.querySelector('.tarefa')

const spanCriadas = document.getElementById('total-tarefas-criadas')
const spanConcluidas = document.getElementById('total-tarefas-concluidas')

let totalCriadas = 0
let totalConcluidas = 0

const atualizarTela = () => {
    if (listaTarefas.children.length === 0) {
        inicial.style.display = 'flex'
        listaTarefas.style.display = 'none'
    } else {
        inicial.style.display = 'none'
        listaTarefas.style.display = 'flex'
    }
}

const atualizarContadores = () => {
    spanCriadas.innerText = totalCriadas
    spanConcluidas.innerText = totalConcluidas
}

btnCriarTarefa.addEventListener('click', () => {
    const texto = tarefaDigitada.value.trim()

    if (texto === '') {
        alert('não é possível criar uma tarefa vazia')
        return
    }

    let novaTarefa = tarefaTemplate.cloneNode(true)
    novaTarefa.style.display = 'flex' 

    const p = novaTarefa.querySelector('p')
    const btnConcluir = novaTarefa.querySelector('.concluir-tarefa')
    const btnLixeira = novaTarefa.querySelector('.lixinho')
    const imgConcluir = btnConcluir.querySelector('img')

    p.innerText = texto

    btnConcluir.addEventListener('click', () => {
        novaTarefa.classList.toggle('tarefa-concluida')

        const concluida = novaTarefa.classList.contains('tarefa-concluida')

        if (concluida) {
            totalConcluidas++
            imgConcluir.src = "./images/checked.png"
        } else {
            totalConcluidas--
            imgConcluir.src = "./images/circle.png"
        }

        atualizarContadores()
    })

    btnLixeira.addEventListener('click', () => {
        if (novaTarefa.classList.contains('tarefa-concluida')) {
            totalConcluidas--
        }

        totalCriadas--
        novaTarefa.remove()

        atualizarContadores()
        atualizarTela()
    })

    listaTarefas.appendChild(novaTarefa)

    totalCriadas++
    atualizarContadores()
    atualizarTela()

    tarefaDigitada.value = ''
})
