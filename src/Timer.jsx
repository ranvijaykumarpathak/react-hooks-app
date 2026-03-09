import { useEffect, useState } from "react";

function Timer(){
    const [count,setCount]=useState(0);

    useEffect(()=>{
        setTimeout(()=>{
                setCount((count)=>count+1)
        },1000);
    });

    return <h3>I have rendered {count } time !!</h3>
}
export default Timer;