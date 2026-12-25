import { useState } from 'react';

export function InputBar({ items, setItems }) {

  const [inputValue, setInputValue] = useState('');

  const handleAddItem = () => {
    const updatedItems = [...items, {
      id: crypto.randomUUID(),
      text: inputValue,
      checked: false
    }];
    setItems(updatedItems);
  };


  return (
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
  );
};