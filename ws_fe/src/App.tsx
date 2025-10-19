import { useEffect, useRef, useState } from "react"

export default function App(){
  const [socket,setSocket] = useState();
  const inputRef = useRef();

    function sendMessage(){
    if(!socket){
      return
    };
    const message = inputRef.current.value;
    //@ts-ignore
    socket.send(message)
  }

  useEffect(() => {  //we are calling socket connection here as it will run whn it mounts
    const ws = new WebSocket("ws://localhost:8000")

    setSocket(ws)

    ws.onmessage = (ev) => { //ev = event
      alert(ev.data);
    }
  }, [])


  return <>  
    <div>
      <input ref={inputRef} type="text" placeholder="Message"></input>
      <button onClick={sendMessage}>Submit</button>
    </div>
  
  </>
}