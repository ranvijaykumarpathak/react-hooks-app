import { useRef } from "react"

const Counter=()=>{
    const count=useRef(0);
    const increase=()=>{
        count.current++;
        console.log(count.current);
    };
    return (
        <>
        <h5>Current count is : {count.current}</h5>
        <button onClick={increase} >Increase</button>
        </>
    )
}
export default Counter;