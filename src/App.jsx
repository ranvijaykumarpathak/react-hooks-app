import Timer from "./Timer"
import { UserContext } from "./UserContext"
import Child from "./Child"
import GrandChild from "./GrandChild"
import RefInputFocus from "./RefInputFocus"
import Counter from "./Counter"

function App() {



  return (
    <>
      <Timer></Timer>
      <UserContext.Provider value="Ranvijay">
        <Child/>
        <GrandChild></GrandChild>
      </UserContext.Provider>

      <RefInputFocus/>
      <Counter/>
    </>
  )
}

export default App
