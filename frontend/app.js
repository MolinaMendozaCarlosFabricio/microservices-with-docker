const API_PORT = 8000; 
const API_BASE_URL = `http://98.87.206.76:${API_PORT}/`; 

const actionForm = document.getElementById('action-form');
const actionsList = document.getElementById('actions-list');
const actionIdInput = document.getElementById('action-id');
const actionInput = document.getElementById('action');
const moodInput = document.getElementById('mood');
const submitButton = document.getElementById('submit-button');
const cancelButton = document.getElementById('cancel-update');
const statusMessage = document.getElementById('status-message');
const fullNameDisplay = document.getElementById('full-name-display');

function showStatus(message, type = 'info') {
    statusMessage.textContent = message;
    statusMessage.className = type;
    setTimeout(() => {
        statusMessage.textContent = '';
        statusMessage.className = '';
    }, 4000);
}

async function fetchFullName() {
    try {
        const response = await fetch(`${API_BASE_URL}molina_mendoza/`);
        const data = await response.json();

        if (response.ok && data.nombre_completo) {
            renderFullName(data.nombre_completo);
        } else {
            console.error('Error al obtener nombre completo:', data.error || 'Respuesta inesperada.');
            fullNameDisplay.innerHTML = `<p style="color: red;">Error al cargar datos personales.</p>`;
        }
    } catch (error) {
        console.error('Error de conexión con la ruta personal:', error);
        fullNameDisplay.innerHTML = `<p style="color: red;">No se pudo conectar con la API personal.</p>`;
    }
}

function renderFullName(fullName) {
    fullNameDisplay.innerHTML = `<p class="personal-info">Desarrollado por: <strong>${fullName}</strong></p>`;
}

async function fetchActions() {
    try {
        const response = await fetch(`${API_BASE_URL}actions_registry/`);
        const data = await response.json();

        if (response.ok) {
            renderActions(data.registry);
        } else {
            showStatus(`Error al obtener registros: ${data.error || 'Desconocido'}`, 'error');
            console.error(data);
        }
    } catch (error) {
        showStatus('Error de conexión con la API.', 'error');
        console.error('Error al obtener acciones:', error);
    }
}

async function handleSubmit(event) {
    event.preventDefault();
    
    const id = actionIdInput.value;
    const action = actionInput.value.trim();
    const mood = moodInput.value.trim();

    if (!action || !mood) {
        showStatus('Por favor, completa ambos campos.', 'error');
        return;
    }

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_BASE_URL}actions_registry/${id}` : `${API_BASE_URL}actions_registry/`;

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ action, mood }),
        });

        const data = await response.json();

        if (response.ok) {
            showStatus(data.message, 'success');
            resetForm();
            fetchActions();
        } else {
            showStatus(`Error al guardar: ${data.error || 'Desconocido'}`, 'error');
            console.error(data);
        }
    } catch (error) {
        showStatus(`Error en la petición: ${error.message}`, 'error');
        console.error('Error en handleSubmit:', error);
    }
}

async function deleteAction(id) {
    if (!confirm(`¿Estás seguro de que quieres eliminar el registro ID ${id}?`)) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}actions_registry/${id}`, {
            method: 'DELETE',
        });

        const data = await response.json();

        if (response.ok) {
            showStatus(data.message, 'success');
            fetchActions();
        } else {
            showStatus(`Error al eliminar: ${data.error || 'Desconocido'}`, 'error');
            console.error(data);
        }
    } catch (error) {
        showStatus(`Error en la petición: ${error.message}`, 'error');
        console.error('Error al eliminar acción:', error);
    }
}

function prepareUpdate(actionData) {
    actionIdInput.value = actionData.id;
    actionInput.value = actionData.action;
    moodInput.value = actionData.mood;
    submitButton.textContent = 'Actualizar';
    cancelButton.style.display = 'inline-block';
    document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' });
}

function resetForm() {
    actionForm.reset();
    actionIdInput.value = '';
    submitButton.textContent = 'Registrar';
    cancelButton.style.display = 'none';
}

function renderActions(actions) {
    actionsList.innerHTML = '';

    if (!actions || actions.length === 0) {
        actionsList.innerHTML = '<tr><td colspan="4">No hay registros almacenados.</td></tr>';
        return;
    }

    actions.forEach(action => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${action.id}</td>
            <td>${action.action}</td>
            <td>${action.mood}</td>
            <td>
                <button class="update-btn" data-id="${action.id}" data-action="${action.action}" data-mood="${action.mood}">Editar</button>
                <button class="delete-btn" data-id="${action.id}">Eliminar</button>
            </td>
        `;
        actionsList.appendChild(row);
    });

    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            deleteAction(e.target.dataset.id);
        });
    });

    document.querySelectorAll('.update-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            prepareUpdate({
                id: e.target.dataset.id,
                action: e.target.dataset.action,
                mood: e.target.dataset.mood,
            });
        });
    });
}


actionForm.addEventListener('submit', handleSubmit);
cancelButton.addEventListener('click', resetForm);
document.addEventListener('DOMContentLoaded', fetchActions);
document.addEventListener('DOMContentLoaded', fetchFullName);