// import { useState } from "react"

import { useState } from "react"

// export default function Batsman(){
//     const [runs, setRuns] = useState(0);
//     const [sixs, setSixs]= useState(0)

    
//     const handleSingle=()=>{
//         const updateRuns= runs + 1;
//         setRuns(updateRuns)
//     }

//     const handleSix=()=>{
//         const updateRuns= runs+ 6;
//         const updateSixes= sixs + 1;
//         setSixs(updateSixes)
//         setRuns(updateRuns)
//     }

//     const handleFour=()=>{
//         const updateRuns= runs + 4;
//         setRuns(updateRuns)
//     }


//     return(
//         <div>
//             <h2>Player: Bangla Batsman</h2>
//             <p><small>Six: {sixs}</small></p>
//             {
//                 runs > 50 && <p>Your Score: 50</p>
//             }
//             <h1>Score: {runs}</h1>
//             <button onClick={handleSingle}>Singles</button>
//             <button onClick={handleFour}>Four</button>
//             <button onClick={handleSix}>Six</button>
//         </div>
//     )
// }

export default function Batsman(){
    let [runs, setRuns] = useState(0);

    const [sixs, setSixs]= useState(0);
    const [fours, setFours]= useState(0);

    const handleSingle=()=>{
        const updateRuns=runs + 1;
        setRuns(updateRuns)
    }

    const handleFour=()=>{
        const updateRuns= runs + 4;
        const updateFour= fours + 1;
        setRuns(updateRuns)
        setFours(updateFour)
    }

    const handleSix=()=>{
        const updateRuns= runs + 6;
        const updateSixes= sixs +1;
        setSixs(updateSixes)
        setRuns(updateRuns)
    }
    return(
        <div>
            <h3>Player: Bangla Bartsman</h3>
            <p><small>Six: {sixs}</small></p>
            <p><small>Four: {fours}</small></p>
            {
                runs > 50 && <p>You score: 50</p>
            }
            <h1>Score: {runs}</h1>
            <button onClick={handleSingle}>Singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}