import { useState } from 'react';
import { Item } from './components/Item';
import './App.css';

function App() {

  const [items] = useState([
    {
      id: 1,
      text: 'sleep at time',
      checked: false
    },
    {
      id: 2,
      text: 'buy mango',
      checked: false
    },
    {
      id: 3,
      text: 'go for a run',
      checked: true
    },
    {
      id: 4,
      text: 'watch movie',
      checked: true
    }
  ]);

  const checkedItems = items.filter((item) => item.checked);
  const unCheckedItems = items.filter((item) => !(item.checked));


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
            <Item 
              key={item.id} 
              id={item.id} 
              text={item.text} 
              checked={item.checked} />
          ))}
        </div>

        <h2 className='completed-heading'>Completed</h2>
        <div className="completed-item-container">
          {checkedItems.map((item) => (
            <Item 
              key={item.id} 
              id={item.id} 
              text={item.text} 
              checked={item.checked} />
          ))}
        </div>
        
        <div className="input-container">
          <input className='input' type="text" placeholder='Type...' />
          <button className='add-button'>+</button>
        </div>
      </main>
    </div>
  );
}

export default App;
