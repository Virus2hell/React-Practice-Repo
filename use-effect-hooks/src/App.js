import logo from './logo.svg';
import './App.css';
import React, { useState , useEffect, use} from 'react';

function App() {
  const [text, setText] = useState('');

  //variation 1 -> Every Render
  // useEffect(() => {
  //   console.log('useEffect called');
  // })

  //variation 2 -> Only on first render
  // useEffect(() => {
  //   console.log('useEffect called on first render');
  // })

  //variation 3 -> Only when text changes
  // useEffect(() => {
  //   console.log('useEffect called when text changes');
  // }, [text]);

  //variation 4 -> to handle unmounting of component
  useEffect(() => {
    console.log('useEffect called when component mounts');

    return () => {
      console.log('useEffect cleanup called when component unmounts');
    }
  }, [text]);

  function textChange(event) {
    setText(event.target.value);
    console.log(text);
  }

  function submitHandler(event) {
    event.preventDefault();
    console.log(text);

    if (text === 'hello'){
      alert('Hello World!');
    }

    if (text === 'bye') {
      alert('Goodbye World!');
    }

    setText('');
  }

  return (
    <div className="App">
      <form onSubmit={submitHandler}>
      <input type="text" onChange={textChange}></input>
      <button type='submit'>submit</button>
      </form>
    </div>
  );
}

export default App;
