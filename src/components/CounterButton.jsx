import {PropTypes} from "prop-types";
import "./Counter.css";

export default function CounterButton({by, incrementCounter, decrementCounter}) {

    return (
        <div className="counter">  
            <button className="increment-btn" onClick={ () =>incrementCounter(by)}>+{by}</button>
            <button className="increment-btn" onClick={() => decrementCounter(by)}>-{by}</button>
        </div>
    );
}

CounterButton.propTypes = {
    by: PropTypes.number
};

CounterButton.defaultProps = {
    by: 1
};