const contenedorTareas = document.getElementById('content_tareas')
const inputTarea = document.getElementById('tarea')
const boxMensaje = document.querySelector('.box_mensaje')
const contenedor = document.querySelector('.content_box')
const error = document.querySelector('.error')

let tareas = JSON.parse(localStorage.getItem('tareas')) || []
let contador = 0
let idTarea

const crearTarea = () => {
    if(inputTarea.value.trim() === ''){
        inputTarea.style.border = '3px solid red'
         error.textContent = 'El campo no puede estar vacio'
        return
    }
    const tareaExiste = tareas.some(item => item.nombre === inputTarea.value)

    if(tareaExiste){
        alert('La tarea ya existe')
    }else{
        const tarea = {
            id: tareas.length + 1,
            nombre: inputTarea.value,
            estado: 'pendiente'
        }
        tareas.push(tarea)
        localStorage.setItem('tareas', JSON.stringify(tareas))
        actualizarCantidad(tareas)
    }
    mostrarTarea(tareas)
    inputTarea.value = ''
    inputTarea.style.border = ''
     error.textContent = ''
}

const mostrarTarea = (filtarTareas) => {
    contenedorTareas.innerHTML = ''
    filtarTareas.forEach((item) => {
        const plantilla = `
            <label class="grupo_tarea" data-id="${item.id}" data-modo="${item.estado}">
            <div class="box_radio">
              <input type="checkbox" class="form_check">
              <span class="title_tarea">${item.nombre}</span>
            </div>

            <button type="button" class="actions tarea" data-action="eliminarTarea">Eliminar</button> 
          </label>
        `
        contenedorTareas.insertAdjacentHTML('beforeend', plantilla)
    })
}

const filtrarDatos = (modo) => {
    if(modo === 'activa'){
        return tareas.filter(item => item.estado === 'pendiente')
    }else if(modo === 'completadas'){
        return tareas.filter(item => item.estado === 'completada')
    }
    return tareas
}

const elimiarTarea = (id) => {
    const index = tareas.findIndex(item => item.id === Number(id))

    if(index !== -1){
        tareas.splice(index, 1)
        const elemento = document.querySelector(`.grupo_tarea[data-id="${id}"]`)
        if(elemento){
            elemento.remove()
        }
        actualizarCantidad(tareas)
    }
    
}
const actualizarCantidad = (lista) => {
    const numero = document.querySelector('.numero')

    if(lista.length){
       numero.textContent = lista.length
    }else{
        numero.textContent = 0
    }
}

contenedor.addEventListener('click', (e) => {
    const boton = e.target.closest('button')
    if(!boton) return
    const action = boton.dataset.action
   
    if(action === 'agregarTarea'){
        crearTarea()
    }else if(action === 'activa'){
        let filtrarActivas = filtrarDatos('activa')
        mostrarTarea(filtrarActivas)
        actualizarCantidad(filtrarActivas)
    }else if(action === 'completadas'){
        let filtrarCompletadas = filtrarDatos('completadas')
        mostrarTarea(filtrarCompletadas)
        actualizarCantidad(filtrarCompletadas)
    
    }else if(action === 'todo'){
        let mostrarTodo = filtrarDatos(null)
        mostrarTarea(mostrarTodo)
        actualizarCantidad(mostrarTodo)
    }
})

contenedorTareas.addEventListener('click', (e) => {
    const checkbox = e.target
    const tarea = checkbox.closest('.grupo_tarea')

     const idTarea = tarea.dataset.id
    const tareaEncontrada = tareas.find(item => item.id === parseInt(idTarea))
    
    if(tareaEncontrada){
        const tituloTarea = tarea.querySelector('.title_tarea')
        if(checkbox.checked){
         tareaEncontrada.estado = 'completada'
         tituloTarea.style.color = 'var(--Purple-300)'
    }else{
        tareaEncontrada.estado = 'pendiente'
         tituloTarea.style.color = ''
    }

     localStorage.setItem('tareas', JSON.stringify(tareas))
    }

    if(e.target.classList.contains('tarea') && tareaEncontrada){
        elimiarTarea(idTarea)
    }

    localStorage.setItem('tareas', JSON.stringify(tareas))
})

mostrarTarea(tareas)