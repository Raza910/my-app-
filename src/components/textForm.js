import React, { useState } from 'react';

export default function TextForm(props) {
  const [text, setText] = useState('');

  const toUpcase = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to Uppercase", "success");
  };

  const toLocase = () => {
    let newText = text.toLowerCase();
    setText(newText);
    // props.showAlert("Converted to Lowercase", "success");
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  const removeSpace = () => {
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "));
    // props.showAlert("Extra spaces removed", "success");
  };

  const clearText = () => {
    setText('');
    // props.showAlert("Text cleared", "success");
  };
  
  // Calculate word count. This handles empty strings correctly.
  const wordCount = text.split(" ").filter(word => word !== "").length;

  return (
    <>
      <div className="container" style={{color: props.mode === 'dark' ? 'white' : 'black'}}>
        <h1 className="my-3">{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            placeholder="Enter your text here"
            value={text}
            onChange={handleOnChange}
            id="myBox"
            rows="8"
            style={{backgroundColor: props.mode === 'dark' ? '#343a40' : 'white', color: props.mode === 'dark' ? 'white' : 'black'}}
          ></textarea>
        </div>
        <button disabled={text.length === 0} className="btn btn-primary mx-2 my-1" onClick={toUpcase}>
          Convert to Uppercase
        </button>
        <button disabled={text.length === 0} className="btn btn-danger mx-2 my-1" onClick={toLocase}>
          Convert to Lowercase
        </button>
        <button disabled={text.length === 0} className="btn btn-warning mx-2 my-1" onClick={removeSpace}>
          Remove Extra Space
        </button>
        <button disabled={text.length === 0} className="btn btn-dark mx-2 my-1" onClick={clearText}>
          Clear it
        </button>
      </div>
      <div className='container my-3' style={{color: props.mode === 'dark' ? 'white' : 'black'}}>
        <h1>Summary of your text</h1>
        <p className='text-secondary'>
          {wordCount} words and {text.length} characters
        </p>
        <p> {0.008 * wordCount} minutes required to read this text.</p>
        <h1>Preview</h1>
        <p>{text.length > 0 ? text : ""}</p>
      </div>
    </>
  );
}