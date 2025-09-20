import { useState } from "react"

export default function Batsman(){
    //ai khan e let er jai ga te const use kore jai bo
    let[runs,setRuns] = useState(0)
    const [sixes,setSixes]=useState(0);
    let[four,setFour]=useState(0);
    let[one,setOne]=useState(0);
    const handlesingle=()=>{
        const updatedRuns=runs+1;
        const updatedOne=one+1;
        setOne(updatedOne);
        setRuns(updatedRuns);
    }
    const fourmarbo=()=>{
        const updatedRuns=runs+4;
        const updatedFour=four+1;
        setFour(updatedFour);
        setRuns(updatedRuns);
    }
    const sixmarbo=()=>{
        const updatedRuns=runs+6;
        const updatedSixes=sixes+1;
        setSixes(updatedSixes);
        setRuns(updatedRuns);
    }
    return(
        <div>
            <h3>player: Bangla Batsman</h3>
            <p><small>six:{sixes}</small></p>
            <h2><small>Four:{four}</small></h2>
            <h2><small>Singles:{one}</small></h2>
            {
                runs>50 && <p>Your score is : 50 plus</p>
            }
            <h1>Score:{runs}</h1>
            <button onClick={handlesingle}>singles</button>
            <button onClick={fourmarbo}>four</button>
             <button onClick={sixmarbo}>six</button>
        </div>
    )
}