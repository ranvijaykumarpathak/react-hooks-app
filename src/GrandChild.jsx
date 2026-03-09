import { useContext } from "react";
import { UserContext } from "./UserContext";

function GrandChild(){
    const user=useContext(UserContext);
    return <h2>from Grand Child : Hello {user}</h2>
}
export default GrandChild;