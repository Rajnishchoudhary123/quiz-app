import React from 'react'
import './Quiz.css'

export const QuestionLIst = ({question , options , handleClick , currentAnswer }) => {
  return (
    <div className='container'>
        <h2 className='qes'>{question}</h2>
        <hr/>
       <div className='lists'> <ul className='list'>
            {options.map((option , index )=>(
                <li key={index} onClick={()=>handleClick(option)} className={currentAnswer === option ? 'selected' : ''}>{option}</li>
            ))}
        </ul>
      </div>
    </div>
  )
}
