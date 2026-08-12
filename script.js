const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const pendingList = document.getElementById('pending-list');
const completedList = document.getElementById('completed-list');

function agregarTarea() {
  const textoTarea = taskInput.value.trim();

  if (textoTarea !== '') {
    const nuevaTarea = document.createElement('li');
    nuevaTarea.textContent = textoTarea;

    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = '✕';
    btnEliminar.classList.add('delete-btn');

    // Al hacer clic en la tarea, se mueve entre pendientes y completados
    nuevaTarea.addEventListener('click', function(e) {
      if (e.target === btnEliminar) return;

      if (nuevaTarea.parentElement === pendingList) {
        completedList.appendChild(nuevaTarea);
      } else {
        pendingList.appendChild(nuevaTarea);
      }
    });

    // Botón para borrar la tarea definitivamente
    btnEliminar.addEventListener('click', function(e) {
      e.stopPropagation();
      nuevaTarea.remove();
    });

    nuevaTarea.appendChild(btnEliminar);
    pendingList.appendChild(nuevaTarea);
    taskInput.value = '';
  }
}

// Usamos el nombre correcto de la función (agregarTarea)
addBtn.addEventListener('click', agregarTarea);

taskInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    agregarTarea();
  }
}); 