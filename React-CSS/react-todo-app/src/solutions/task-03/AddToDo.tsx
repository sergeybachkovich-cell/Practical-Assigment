import React, { FormEvent, useEffect, useState } from 'react';
import { Todo } from '../../types';

/**
 * Task 3: AddToDo Component
 * 
 * Theory: React Hooks - useState
 * 
 * React Hooks are functions that allow you to "hook into" React state and lifecycle features
 * from function components. useState is the most fundamental hook for managing component state.
 * 
 * useState Hook:
 * - Returns an array with two elements: [state, setState]
 * - First element is the current state value
 * - Second element is a function to update the state
 * - State updates trigger component re-renders
 * 
 * State Management Best Practices:
 * 1. Never modify state directly (mutate the state object)
 * 2. Always use the setter function provided by useState
 * 3. State updates are asynchronous
 * 4. React batches state updates for performance
 * 5. Use functional updates when new state depends on previous state
 * 
 * Event Handling in React:
 * - Use camelCase for event handlers (onClick, onChange, onSubmit)
 * - Event handlers receive a synthetic event object
 * - Prevent default behavior with event.preventDefault()
 * - Access input values through event.target.value
 * 
 * Key Concepts:
 * - State is component-specific and isolated
 * - State changes cause re-renders
 * - Use controlled components for form inputs
 * - Handle form submission properly
 */
export const AddToDo: React.FC = () => {
  // TODO: Implement the AddToDo component
  // 
  // Requirements:
  // 1. Create a controlled input field for todo title
  // 2. Add a button to submit the new todo
  // 3. Handle form submission (prevent default behavior)
  // 4. Clear the input after adding a todo
  // 5. Don't add empty todos
  // 
  // Example implementation:
  // const [inputValue, setInputValue] = useState('');
  // const [todos, setTodos] = useState<Todo[]>([]);


  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState<Todo[]>([]);
  
  useEffect(() => {
        console.log('Updated todos:', todos);
    }, [todos]);

  const handleSubmit: any = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const value = (formData.get('labelInput') as string).trim();

    if (!value) return;

    setInputValue(value);

    const newTodo: Todo = {
        id: todos.length + 1,
        title: value,
        completed: false,
    }
    console.log('Created todo:', newTodo);
    setTodos([...todos, newTodo]);
    form.reset();
    
  }

  return (
    <div>
      <h4>Add ToDo Component</h4>
      <form onSubmit={handleSubmit}>
        <label htmlFor='labelInput'>
            Label:
            <input id='labelInput' name='labelInput' type='text' placeholder="Add todo" />
        </label>
        <button type='submit'>Submit</button>
      </form>
    </div>
  );
}; 