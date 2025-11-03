import { useState,useEffect  } from 'react';
import './App.css';

function App() {

  const [quotes, setQuotes] = useState("");

  const getQuote = () => {
    fetch("https://quotes-api-self.vercel.app/quote")
    .then((res) => res.json())
    .then((data) => {
      setQuotes(data)
      //console.log(data)
    });
  }

  useEffect(() => {
    getQuote();
  }, [])

  return (
    <div className="App">
      <div className='quote'>
      <p>{quotes.quote}</p>
      <p>{quotes.author}</p>
      <div className='btnContainer'>
      <button onClick={getQuote} className='btn'>Get Quote</button>
      </div>
    </div>
  </div>
  );
}

export default App;
