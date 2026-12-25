// import { useState } from 'react';

export function Item({item, items, setItems}) {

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

  return (
    <div className="item">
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
  );
};