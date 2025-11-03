import React, { useState } from 'react';
import './App.css';
import Accordion from './Accordion';

function App() {

  const [active, setActive] = useState("");

  return (
    <div className="App">
      <h1> FAQ Applicaton</h1>
      <Accordion title="Question 1" active={active} setActive={setActive}/>
      <Accordion title="Question 2" active={active} setActive={setActive}/>
      <Accordion title="Question 3" active={active} setActive={setActive}/>
      <Accordion title="Question 4" active={active} setActive={setActive}/>
      <Accordion title="Question 5" active={active} setActive={setActive}/>
    </div>
  );
}

export default App;
