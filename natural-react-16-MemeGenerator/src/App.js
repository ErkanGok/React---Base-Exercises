import { useState } from 'react';
import './App.css';
import Header from './Header.js'
import MemeGenerator from './MemeGenerator.js';

function App() {
  return (
    <div className="App">
      <Header name="Meme Generator" />
      <MemeGenerator/>
    </div>
  );
}

export default App;
