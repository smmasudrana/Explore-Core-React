// export default function toDo({task}){

//     return(
//         <li>Task: {task}</li>
//     )
// }



//----------------------------------------------
// export default function toDo({task, isDone}){
//     if(isDone === true){
//         return <li>Done: {task}</li>
//     }
//     else{
//         return <li>Pending: {task}</li>
//     }
// }


//------------------------------------
// export default function toDo({task, isDone}){
//     if(isDone === true){
//         return <li>Done: {task}</li>
//     }
//     return <li>Pending: {task}</li>

// }


//conditional rendering wtih ternary-----------------
// export default function ToDo({task, isDone}){
//     return isDone ?  <li>Done: {task}</li> : <li>Note Done: {task}</li>
// }


//conditional rendering with && oparator-------------
// export default function ToDo({task, isDone}){
//     return isDone && <li>Done Task: {task}</li>
// }


//conditional rendering with || oparator-------------
// export default function ToDo({task, isDone}){
//     return isDone || <li>Not Done Task: {task}</li>
// }


// Conditional rendering using variable
export default function ToDo({ task, isDone, time }) {
  // যদি time না থাকে, তবে displayTime = 100
  const displayTime = time ? time : 100;

  let listItem;

  if (isDone === true) {
    listItem = (<li>Done: {task} | Time: {displayTime}</li>);
  } else {
    listItem = <li>Pending: {task}</li>;
  }

  return listItem;
}