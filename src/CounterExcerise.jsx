
import styles from "./Counter.module.css"
import { useState } from "react"

export const Increment = () =>{
    const [count,setcount]=useState(0);
    const incrementbtn=()=>{
        setcount(count+1);
    }
    const decrementbtn=()=>{
        setcount(count-1)
    }
    const resetbtn=()=>{
        setcount(0)
    }
    return(
        <div>
        <button className={styles.increment} onClick={decrementbtn}>-</button>
        
        <button className={styles.decrement} onClick={incrementbtn}>+</button>

        <button className={styles.reset} onClick={resetbtn}>Reset</button>
        <h1>{count}</h1>
        </div>
    )

}