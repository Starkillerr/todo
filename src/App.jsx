import React, { useState } from 'react';

export const App = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');

  const addTodo = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newTodo = {
      id: Date.now(),
      title: input,
      completed: false,
    };

    setTodos(prev => [newTodo, ...prev]);
    setInput('');
  };

  const toggleTodo = (id) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(prev => prev.filter(todo => !todo.completed));
  };

  const toggleAll = () => {
    const allCompleted = todos.length > 0 && todos.every(t => t.completed);
    setTodos(prev => prev.map(t => ({ ...t, completed: !allCompleted })));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const itemsLeft = todos.filter(t => !t.completed).length;

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <header className="todoapp__header">
          <button
            type="button"
            className={`todoapp__toggle-all ${todos.length > 0 && todos.every(t => t.completed) ? 'active' : ''}`}
            onClick={toggleAll}
          />

          <form onSubmit={addTodo}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              type="text"
              className="todoapp__new-todo"
              placeholder="What needs to be done?"
            />
          </form>
        </header>

        <section className="todoapp__main">
          {filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
              updateTodo={(id, newTitle) => {
                setTodos(prev =>
                  prev.map(t =>
                    t.id === id ? { ...t, title: newTitle } : t
                  )
                );
              }}
            />
          ))}
        </section>

        {todos.length > 0 && (
          <footer className="todoapp__footer">
            <span className="todo-count">{itemsLeft} items left</span>

            <nav className="filter">
              <a
                href="#/"
                className={`filter__link ${filter === 'all' ? 'selected' : ''}`}
                onClick={() => setFilter('all')}
              >
                All
              </a>
              <a
                href="#/active"
                className={`filter__link ${filter === 'active' ? 'selected' : ''}`}
                onClick={() => setFilter('active')}
              >
                Active
              </a>
              <a
                href="#/completed"
                className={`filter__link ${filter === 'completed' ? 'selected' : ''}`}
                onClick={() => setFilter('completed')}
              >
                Completed
              </a>
            </nav>

            <button
              type="button"
              className="todoapp__clear-completed"
              disabled={!todos.some(t => t.completed)}
              onClick={clearCompleted}
            >
              Clear completed
            </button>
          </footer>
        )}
      </div>
    </div>
  );
};

const TodoItem = ({ todo, toggleTodo, deleteTodo, updateTodo }) => {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.title);

  const handleBlur = () => {
    setEditing(false);
    if (text.trim()) {
      updateTodo(todo.id, text);
    } else {
      deleteTodo(todo.id);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleBlur();
    } else if (e.key === 'Escape') {
      setEditing(false);
      setText(todo.title);
    }
  };

  return (
   <div className={`todo ${todo.completed ? 'completed' : ''}`}>
  {/* Чекбокс с label */}
  <input
    id={`todo-${todo.id}`}
    type="checkbox"
    className="todo__status"
    checked={todo.completed}
    onChange={() => toggleTodo(todo.id)}
  />
  <label htmlFor={`todo-${todo.id}`} className="todo__status-label" />

  {/* Редактируемый текст */}
  {editing ? (
    <input
      className="todo__title-field"
      value={text}
      onChange={e => setText(e.target.value)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      autoFocus
    />
  ) : (
    <span
      className="todo__title"
      onDoubleClick={() => setEditing(true)}
    >
      {todo.title}
    </span>
  )}

  {/* Кнопка удаления */}
  <button
    type="button"
    className="todo__remove"
    onClick={() => deleteTodo(todo.id)}
  >
    ×
  </button>
</div>
  );
};