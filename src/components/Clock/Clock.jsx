import { useRef, useState, useEffect } from "react";
export const Clock = () => {
    const [time, setTime] = useState(() =>  new Date());
    
    const id = useRef(null)
  
    useEffect(() => {
      id.current =  setInterval(() => {
            setTime(new Date())
      }, 1000)
        
        return () => clearInterval(id.current);
    }, [])

    const  handleStop = () => {
        clearInterval(id.current)
        id.current = null
    }
    return (
      <>
            <p>{time.toLocaleTimeString() }</p>
        <button type="button" onClick={handleStop}>stop time</button>
      </>
    );
}


