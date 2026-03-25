import React, { useState } from 'react'
import { QuestionLIst } from './QuestionLIst';

const Quiz = () => {

    const questions= [
        {

        question : "1. What is ReactJS mainly used for building?" ,
        options : ['Database connections','API backends','User interfaces',' Design platforms'],
        answer : "User interfaces"
    },
    {
        question :"2. What does JSX stand for in React?",
        options : ['JavaScript Execution','JavaScript XML','JavaScript Extra','JSON eXtension'],
        answer :"JavaScript XML"
    },
    {
        question : "3. React.js is primarily used for which of the following?",
        options :['Backend Development','Database Management','Frontend Development','Mobile App Development'],
        answer : "Frontend Development"
    },
    {
        question :"4. What is the main purpose of JSX in React?",
        options : ['Database Query Language','JavaScript Function','CSS Styling','HTML-like syntax'],
        answer : "HTML-like syntax"
    },
    {
        question :"5. React.js is written in which of the following language?",
        options : ['C','C++','Javascript','Java'],
        answer : "Javascript"
    },
    {
        question :"6. How do you create a React application?",
        options :['Using Node.js','Writing plain JavaScript','Using : npx create-react-app command','Using HTML'],
        answer : "Using : npx create-react-app command"
    },
    {
        question : "7. What is React Router used for?",
        options : ['To handle routing in a React app','To manage the state in React','To perform side effects','To create components'],
        answer :"To handle routing in a React app"
    },
    {
        question : "8. What is React.Fragment used for?",
        options : ['To manage state','To group element without adding extra nodes to the DOM','To updates the Components UI','To optimize the components performence'],
        answer : "To group element without adding extra nodes to the DOM"
    },
    {
         question : "9. Which component in React Router is used to define a route?",
        options : ['Link','BrowserRoute','Route','Switch'],
        answer : "Route"
    }

]

const [currentQuestionIndex , setCurrentQuestionIndex]= useState(0);
const [currentAnswer , setCurrentAnswer] = useState(null);

const [score , setScore] = useState(0);

const handleClick =(option)=>{
    if(currentAnswer !== null) return;
    setCurrentAnswer(option)
    if(option === questions[currentQuestionIndex].answer){
        setScore( score +1)
    }
}

const handleNextQuestion =()=>{
setCurrentQuestionIndex(currentQuestionIndex + 1)
setCurrentAnswer(null)
}
    console.log(score);
    
  return (
    <div className='main'>

        {currentQuestionIndex < questions.length ? <div> <QuestionLIst question ={questions[currentQuestionIndex].question} 
        
        options = {questions[currentQuestionIndex].options} handleClick={handleClick} currentAnswer={currentAnswer} />

       <div className='btn'> 
        <button disabled={currentAnswer === null} className={currentAnswer === null ? 'button-disable' : 'button'} onClick={handleNextQuestion} >Next Question</button>
       </div> </div> : <div className='score'>Your score is {score}  </div> }
    </div>
  )
  
}

export default Quiz 


