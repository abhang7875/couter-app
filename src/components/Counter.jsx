 import { useState } from "react";
import CounterButton from "./CounterButton";

export default function Counter(){
    const [count, setCount] = useState(0);

    function incrementCounter(by) {
        setCount(count + by);
    }

    function decrementCounter(by) {
        if(count - by < 0) setCount(0);
        else setCount(count - by);
    }

    return (
        <div className="counter">
            <span className="counter-value">{count}</span> <br/>
            <CounterButton by={1} incrementCounter={incrementCounter} decrementCounter={decrementCounter}/>
            <CounterButton by={3} incrementCounter={incrementCounter} decrementCounter={decrementCounter}/>
            <CounterButton by={5} incrementCounter={incrementCounter} decrementCounter={decrementCounter}/>
            <button className="reset-btn" onClick={() => setCount(0)}>Reset</button>
        </div>
    );
}