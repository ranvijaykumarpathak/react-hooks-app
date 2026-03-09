import { useRef } from "react";

function RefInputFocus(){
    const inputref=useRef();


    const focusInput=()=>{
        inputref.current.focus();
    };

    return(
        <div>
            <input ref={inputref} type="text"/>
            <button onClick={focusInput}>Focus Input </button>
        </div>
    )
}
export default RefInputFocus;