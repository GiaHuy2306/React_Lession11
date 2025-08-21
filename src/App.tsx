import { useState } from 'react'
import Name from './components/PTIT_CNTT2_IT201_Session11_Bai01/Exercise01';
import Infor from './components/PTIT_CNTT2_IT201_Session11_Bai02/Exercise02';
import Exercise03 from './components/PTIT_CNTT2_IT201_Session11_Bai03/Exercise03';
import Parent_Comp from './components/PTIT_CNTT2_IT201_Session11_Bai04/Parent_Comp';
import ParentProduct from './components/PTIT_CNTT2_IT201_Session11_Bai05/ParentProduct';
import ListPost from './components/PTIT_CNTT2_IT201_Session11_Bai06/ListPost';
import Status from './components/PTIT_CNTT2_IT201_Session11_Bai07/Status';
import Todo from './components/PTIT_CNTT2_IT201_Session11_Bai08/Todo';
import "./App.css"

function App() {
  const [exercise, setExercise] = useState(1);

  return (
    <div>
      <h1>Chọn bài tập</h1>
      <button onClick={() => setExercise(1)}>Bài 1</button>
      <button onClick={() => setExercise(2)}>Bài 2</button>
      <button onClick={() => setExercise(3)}>Bài 3</button>
      <button onClick={() => setExercise(4)}>Bài 4</button>
      <button onClick={() => setExercise(5)}>Bài 5</button>
      <button onClick={() => setExercise(6)}>Bài 6</button>
      <button onClick={() => setExercise(7)}>Bài 7</button>
      <button onClick={() => setExercise(8)}>Bài 8</button>

      <hr />

      {exercise === 1 && < Name />}
      {exercise === 2 && < Infor />}
      {exercise === 3 && < Exercise03 />}
      {exercise === 4 && < Parent_Comp />}
      {exercise === 5 && < ParentProduct />}
      {exercise === 6 && < ListPost />}
      {exercise === 7 && < Status />}
      {exercise === 8 && < Todo />}
    </div>
  )
}

export default App
