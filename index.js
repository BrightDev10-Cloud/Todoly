document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addButton = document.getElementById('add-button');
    const todoList = document.getElementById('todo-list');
    const themeSwitcher = document.getElementById('theme-switcher');
    const body = document.body;

    // Theme switcher logic
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        body.classList.add(currentTheme);
        if (currentTheme === 'dark-theme') {
            themeSwitcher.textContent = '☀️';
        }
    }

    themeSwitcher.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        let theme = 'light-theme';
        if (body.classList.contains('dark-theme')) {
            theme = 'dark-theme';
            themeSwitcher.textContent = '☀️';
        } else {
            themeSwitcher.textContent = '🌙';
        }
        localStorage.setItem('theme', theme);
    });

    // SVG for the complete icon
    const completeIconSvg = `
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 6L9 17L4 12" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `;

    // Function to add a new to-do item
    const addTodo = () => {
        const todoText = todoInput.value.trim();

        if (todoText !== '') {
            const listItem = document.createElement('li');
            listItem.className = 'todo-item';

            const span = document.createElement('span');
            span.textContent = todoText;
            span.addEventListener('click', () => {
                listItem.classList.toggle('completed');
                if (listItem.classList.contains('completed')) {
                    confetti({
                        particleCount: 100,
                        spread: 70,
                        origin: { y: 0.6 }
                    });
                }
            });

            const completeButton = document.createElement('button');
            completeButton.className = 'complete-button';
            completeButton.innerHTML = completeIconSvg;
            completeButton.addEventListener('click', () => {
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 }
                });
                todoList.removeChild(listItem);
            });

            listItem.appendChild(span);
            listItem.appendChild(completeButton);
            todoList.appendChild(listItem);

            todoInput.value = '';
            todoInput.focus();
        }
    };

    // Event listeners
    addButton.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
});
