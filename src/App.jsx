import './App.css';

import { add, diff, divide, mult } from './utilis/math/math';

function App() {


  const sum  = add(2,4);
  const subs = diff(12,8);
  const goonfol = mult(2,3);
  const divideInfo = divide(5,3);



  console.log(sum , subs , goonfol , divideInfo);
  


  return (
    <>
      
    </>
  )
}

export default App
