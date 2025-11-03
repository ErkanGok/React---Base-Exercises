import React, {useState} from 'react';
import './App.css';


function App() {

  const [newItem, setNewItem] = useState("");
  const [items, setItems] = useState([]);

  function addItem() {

    if(!newItem) {
      alert("New An Item");
      return;
    }

    const item = {
      id: Math.floor(Math.random()*1000),
      value: newItem
    }
    setItems(oldItems => [...oldItems,item])
    setNewItem("");
  }

  function deletedItem(id) {
    const newArray = items.filter(item => item.id !== id);
    setItems(newArray);
  }

  return (
    <div className="App">
      <h1>ToDo List App</h1>
      <input
      type='text'
      placeholder='Add An Item'
      value = {newItem}
      onChange={e => setNewItem(e.target.value)}
      />
      <button onClick={() => addItem()}>Add</button>
      <ul>
        {items.map(item =>{
          return(
            <li key={item.id}>{item.value}<button onClick={() => deletedItem(item.id)}>X</button></li>
          )
        })}
      </ul>
    </div>
  );
}

export default App;
