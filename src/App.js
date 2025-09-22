import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const [input, setInput] = useState('');

  useEffect(() =>{
    document.title = input;
    return(
      console.log('Resetado')
    );
  }, [input]);

  return(
    <div>
      <input type='text' onChange={(titulo) => {
        setInput(titulo.target.value);
      }}></input>
    </div>
  )
}

export default App;
