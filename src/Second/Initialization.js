import React, { useReducer } from 'react'
const reducer=(state,action)=>{
    switch(action.type){
      //  case "Increment":
      //   return state+1;
      //   case "Decrement":
      //     return state-1;
      //     case "Reset":
      //       return 0;
      //       default:
      //         return state;
      case "Monday":
        return "Monday";
        case "Tuesday":
        return "Tuesday";
        case "Wednesday":
        return "Wednesday";
        case "Thursday":
        return "Thursday";
        case "Friday":
        return "Friday";
        case "Saturday":
          return "Saturday";

    }
}
const Initialization = () => {
    // const [state, dispatch] = useReducer(reducer, 0);
    const [state,dispatch] =useReducer(reducer,"Sunday");

  return (
    <div>
      <h1>{state}</h1>
      {/* <button onClick={()=>dispatch({type:"Increment"})}>Increment</button>
      <button onClick={()=>dispatch({type:"Decrement"})}>Decrement</button>
      <button onClick={()=>dispatch({type:"Reset"})}>Reset</button> */}
      <button onClick={()=>dispatch({type:"Monday"})}>Monday</button>
      <button onClick={()=>dispatch({type:"Tuesday"})}>Tuesday</button>
      <button onClick={()=>dispatch({type:"Wednesday"})}>Wednesday</button>
      <button onClick={()=>dispatch({type:"Thursday"})}>Thursday</button>
      <button onClick={()=>dispatch({type:"Friday"})}>Friday</button>
      <button onClick={()=>dispatch({type:"Saturday"})}>Saturday</button>
      

    </div>
  )
}

export default Initialization
