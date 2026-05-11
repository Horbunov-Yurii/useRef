import { useState, useRef } from "react";

export const Form = () => {
    const inputOne = useRef(null)
    const inputTwo = useRef(null)
    const inputTree = useRef(null)

    const handleSubmit = (evt) => {
        evt.preventDefault()
        inputOne.current.style.borderColor = "red";
        inputTwo.current.style.borderColor = "green";
        inputTree.current.style.borderColor = "blue";
}

  return (
    <form onSubmit={handleSubmit}>
        <input type="text" ref={inputOne} />
        <input type="text" ref={inputTwo}/>
        <input type="text" ref={inputTree}/>
  <button type="submit">Sent</button>
    </form>
  );
};
