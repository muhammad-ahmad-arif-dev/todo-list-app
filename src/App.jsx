import { useEffect, useState } from 'react';
import { Item } from './components/Item';
import { InputBar } from './components/InputBar';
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
      return saved ? JSON.parse(saved) : DEFAULT_VALUES;
    } catch {
      return DEFAULT_VALUES;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);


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

            <Item key={item.id}
              item={item}
              items={items}
              setItems={setItems}
            />
          ))}

        </div>

        <h2 className='completed-heading'>Completed</h2>
        <div className="completed-item-container">
          {checkedItems.map((item) => (

            <Item key={item.id}
              item={item}
              items={items}
              setItems={setItems}
            />

          ))}
        </div>

        <InputBar items={items} setItems={setItems} />

      </main>
    </div>
  );
}

export default App;
