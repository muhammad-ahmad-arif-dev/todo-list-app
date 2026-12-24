// import { useState } from 'react';

export function Item({id, text, checked }) {

  return (
    <div className="item">
      <input 
        id={id} 
        className='checkbox' 
        type="checkbox" 
        checked={checked}
      />
      <label className='item-text' htmlFor={id}>{text}</label>
      <button className="delete-button">&#128465;</button>
    </div>
  );
};