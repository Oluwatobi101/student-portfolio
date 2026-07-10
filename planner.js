// Global array to manage the planner task objects
let dynamicTasks = [];

// Grabbing references to DOM interface items
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

// Main function to render array items to the browser UI screen
function renderTasks() {
    // Clear out the HTML container list before updating
    taskList.innerHTML = "";

    // Loop over the array elements using a basic function routine
    dynamicTasks.forEach(function(task, index) {
        // Create parent list element item
        const li = document.createElement('li');
        li.className = 'task-item';
        if (task.isFinished) {
            li.classList.add('completed');
        }

        // Add task description layout string text
        const textSpan = document.createElement('span');
        textSpan.className = 'task-text';
        textSpan.innerText = task.title;
        li.appendChild(textSpan);

        // Container div layout for contextual interactive buttons
        const actionDiv = document.createElement('div');
        actionDiv.className = 'task-actions';

        // Checkmark Completed Task Button Setup
        const completeBtn = document.createElement('button');
        completeBtn.className = 'complete-btn';
        completeBtn.innerText = task.isFinished ? 'Undo' : 'Done';
        completeBtn.addEventListener('click', function() {
            toggleTaskStatus(index);
        });
        actionDiv.appendChild(completeBtn);

        // Delete Task Button Setup
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerText = 'Delete';
        deleteBtn.addEventListener('click', function() {
            removeTaskItem(index);
        });
        actionDiv.appendChild(deleteBtn);

        // Append actions wrapper inside primary list node element
        li.appendChild(actionDiv);
        taskList.appendChild(li);
    });
}

// Function triggered to process user input events
function handleNewTaskSubmission() {
    const rawText = taskInput.value.trim();

    // Basic empty check validation block
    if (rawText === "") {
        alert("Please enter a valid task description before saving.");
        return;
    }

    // Creating object representation tracking fields
    const taskObject = {
        title: rawText,
        isFinished: false
    };

    // Storing user parameters within collection data array structures
    dynamicTasks.push(taskObject);

    // Wipe layout elements fields clean and update view
    taskInput.value = "";
    renderTasks();
}

// Function to handle changing task state parameter criteria flags
function toggleTaskStatus(targetIndex) {
    dynamicTasks[targetIndex].isFinished = !dynamicTasks[targetIndex].isFinished;
    renderTasks();
}

// Function to handle stripping out selected records indexes array objects
function removeTaskItem(targetIndex) {
    dynamicTasks.splice(targetIndex, 1);
    renderTasks();
}

// Connect explicit event triggers interfaces actions click routines
addTaskBtn.addEventListener('click', handleNewTaskSubmission);

// Enable intuitive accessibility interaction mapping keys listeners elements
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        handleNewTaskSubmission();
    }
});

