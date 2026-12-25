import { Item } from './Item';

export function Items({ specificItems ,items, setItems }) {
  return (
    
      specificItems.map((item) => (

        <Item key={item.id}
          item={item}
          items={items}
          setItems={setItems}
        />

      ))
    
  );
};