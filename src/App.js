import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";



function App() {
    return (
        <>
            <div className="App">
              {
                // Example1
                // console.log(
                //   <DivWithChild>
                //     <p>Новый Текст</p>
                //     <div>Новый элемент div</div>
                //   </DivWithChild>
                // )

                //Example2
                // <div>
                //   <h2>Пример 2 использования "children"</h2>
                //   <BorderComp>
                //     <p>Этот абзац находится внутри рамки</p>
                //     <button>Кнопка внутри рамки</button>
                //   </BorderComp>
                  
                //   <BorderComp>
                //     <h3>Новый заголовок</h3>
                //   </BorderComp>
                //   <p>Этот абзац находится снаружи рамки</p>
                // </div>

                //Example3
                // <div>
                //   <h2>Пример 3 использования "props.children"</h2>
                //   <Card title="Карточка 1">
                //     <p>Это содержимое первой карточки</p>
                //     <button>Действие</button>
                //   </Card>
                //   <Card title="Карточка 2">
                //     <p>Это содержимое второй карточки.</p>
                //     <a href="#">Ссылка</a>
                //   </Card>
                // </div>
                  
                //Example4
                <div>
                  <h1>Пример Render props с функциональным компонентами</h1>
                  <MouseTracker render={({x, y}) => <MouseInfo x={x} y={y} />}/>
                </div>
              }
            </div>
        </>
    );
}

function DivWithChild({children}) {
  return ( 
    <div>
      {children}
    </div>
   );
}

function BorderComp({ children}) {
  return ( 
    <div style={{border: '2px solid #000', padding: '16px'}}>
      {children}
    </div>
   );
}

function Card({title, children}) {
  return ( 
    <div style={{ border: '1px solid #ccc', padding: '16px', marginBottom: '16px'}}>
      <h2>{title}</h2>
      <p>Любой рекламный текст</p>
      {children}
    </div>
   );
}

///////////////Render props

// Компонент для отслеживания курсора мыши
const MouseTracker = ({render}) => {
  const [position, setPosition] = useState({x: 0, y: 0});

  const handleMouseMove = (event) => {
    setPosition({x: event.clientX, y: event.clientY});
  };
  return (
    <div style={{ height: '100vh' }} onMouseDown={handleMouseMove}>
      {/* Внутри Render prop используем переданную функцию */}
      {render(position)}
    </div>
  );
}

const MouseInfo = ({x, y}) => {
  return (
    <div>
      <h2>Положение курсора мыши</h2>
      <p>X: {x}, Y: {y}</p>
    </div>
  );
}

export default App;
