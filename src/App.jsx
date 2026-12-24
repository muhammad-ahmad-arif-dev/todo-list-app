import { useEffect, useState } from 'react';
// import { Item } from './components/Item';
import './App.css';


//the screaming snake case is used due to being top level variables
const STORAGE_KEY = 'items'
const DEFAULT_VALUES = [
  { id: 1, text: 'sleep at time', checked: false },
  { id: 2, text: 'buy mango', checked: false },
  { id: 3, text: 'go for a run', checked: true },
  { id: 4, text: 'watch movie', checked: true }
];

function App() {
 //using lazy initializer funciton for the first time
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved? JSON.parse(saved) : DEFAULT_VALUES;
    } catch {
      return DEFAULT_VALUES;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const [inputValue, setInputValue] = useState('');

  const checkedItems = items.filter((item) => item.checked);
  const unCheckedItems = items.filter((item) => !(item.checked));

  const handleToggleItem = (id) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleDeleteItem = (id) => {
    const updatedItems = items.filter((item) => !(item.id === id));
    setItems(updatedItems);
  };

  const handleAddItem = () => {
    const updatedItems = [...items, {
      id: crypto.randomUUID(),
      text: inputValue,
      checked: false
    }];
    setItems(updatedItems);
  };


  return (

    <div className="app">
      <title>Todo App</title>

      <header>
        <div className='logo'><h1>Todo App</h1></div>
        <nav>
          <button>&#8942;</button>
        </nav>
      </header>

      <main className='main'>

        <div className='item-container'>

          {unCheckedItems.map((item) => (
            <div className="item" key={item.id}>
              <input
                id={item.id}
                className='checkbox'
                type="checkbox"
                checked={item.checked}
                onChange={() => handleToggleItem(item.id)}
              />
              <label className='item-text' htmlFor={item.id}>{item.text}</label>
              <button className="delete-button" onClick={() => handleDeleteItem(item.id)}>&#128465;</button>
            </div>
          ))}

        </div>

        <h2 className='completed-heading'>Completed</h2>
        <div className="completed-item-container">
          {checkedItems.map((item) => (
            <div className="item" key={item.id}>
              <input
                id={item.id}
                className='checkbox'
                type="checkbox"
                checked={item.checked}
                onChange={() => handleToggleItem(item.id)}
              />
              <label className='item-text' htmlFor={item.id}>{item.text}</label>
              <button className="delete-button" onClick={() => handleDeleteItem(item.id)}>&#128465;</button>
            </div>
          ))}
        </div>

        <div className="input-container">
          <form 
            action="submit" 
            className="input-container-form"
            onSubmit={handleAddItem}>
            <input 
              className='input' 
              type="text" 
              placeholder="Type..."
              value={inputValue} 
              onChange={(event) => {
                setInputValue(event.target.value);
              }} 
            />
            <button className="add-button" type="submit">+</button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default App;
