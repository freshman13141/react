import { useState } from 'react'
const list = [{id:'1',name:'John'},{id:'2',name:'Tom'},{id:'3',name:'Brown'}]
const message = "this is a message"
const flag = false
const loading = true
const cli = (name,e) => {
	console.log("click",name,e)
}
function getName(){
	return 'jack'
}
function App() {
  const [count, setCount] = useState(0)
function Button(){
	return <span><input type="text"></input><button>click me</button></span>
}
  return (
    <>
      <div className="App" style={{justifyContent:'space-between'}}>
		<input type="input"/>
		<Button/>
		<select>
			<option value="">aaa</option>
		</select>
      </div>
      
    </>
  )
}

export default App
