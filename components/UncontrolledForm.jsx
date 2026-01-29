import React, { useRef } from 'react';
export default function UncontrolledForm() {
    const inputRef=useRef();
    const handleSubmit=(e)=>{
        e.preventDefault();
        alert(`value:${inputRef.current.value}`);
        };
    return (
        <form onSubmit={handleSubmit}>
            <input ref={inputRef} type="text" placeholder="enter value"/>
            <button type='submit'>Submit</button>
        </form>
    );
    };