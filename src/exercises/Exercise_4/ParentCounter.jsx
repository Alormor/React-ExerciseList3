import React, { useState } from 'react';
import Button from "./ButtonIncrement";
import ButtonIncrement from './ButtonIncrement';
import ButtonReset from './ButtonReset';

export default function ParentCounter(){
    const [count, setCount] = useState(0);

    function increment(){
        setCount(count + 1);
    }

    function reset(){
        setCount(0);
    }

    return(
        <>
            <h2>Counter: {count}</h2>
            <div id='buttons'>
                <ButtonIncrement onClick={increment} />
                <ButtonReset onClick={reset} />
            </div>
        </>
    )
}