import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { questions } from '../../../../json/question.json'

export default function QuizCard({ questionNumber, submitted, score }) {
    const navigate = useNavigate()

    const [answerOneClass, setAnswerOneClass] = useState("border-2")
    const [answerTwoClass, setAnswerTwoClass] = useState("border-2")
    const [answerThreeClass, setAnswerThreeClass] = useState("border-2")
    const [answerFourClass, setAnswerFourClass] = useState("border-2")

    const [answer, setAnswer] = useState('')

    function buttonClicked() {
        setAnswerOneClass("border-2")
        setAnswerTwoClass("border-2")
        setAnswerThreeClass("border-2")
        setAnswerFourClass("border-2")

        submitted(questionNumber)

        if(answer == questions[questionNumber - 1].correctAnswer) {
            score(10)
        }
        
        if(questionNumber == '10') {
            navigate("/score-page")
        }
    }

    return(
        <div   
            className="min-h-[757px] md:min-h-[711px] pt-[93px] text-[rgb(40,27,90)]
                "
        >
            <div 
                className="flex flex-col min-h-[462.5px] md:min-h-[400px] mx-[14px] 
                    md:mx-[135px] my-[24px] md:my-[10px] px-[18px] md:px-[38px] 
                    py-[14px] md:py-[28px] border-2 md:border-3 
                    border-[rgb(40,27,90)] rounded-[16px] md:rounded-[22px] 
                    shadow-[0.25rem_0.25rem_0rem_0rem_rgb(40,27,90)] 
                    md:shadow-[0.5rem_0.5rem_0rem_0rem_rgb(40,27,90)]
                    bg-white"
            >
                <h1 className="text-[18px] font-semibold">
                    Question {questionNumber} of {questions.length}
                </h1>

                <p className="text-[14px]">
                    ++++++++++++++++======================
                </p>

                <h2 
                    className="text-[24px] md:text-[35px] font-semibold mt-[12px]
                         "
                >
                    {questions[questionNumber - 1].question}
                </h2>

                <div className="grid md:grid-cols-2 my-[12px] gap-[12px]">
                    <button
                        className={`${answerOneClass} border-[rgb(40,27,90)] 
                            text-[16px] rounded-[12px] text-start px-4 md:px-5 
                            py-3 md:py-4`
                        }
                        onClick={() => {
                            setAnswerOneClass("border-4 bg-[rgb(227,220,252)] selected")
                            setAnswerTwoClass("border-2")
                            setAnswerThreeClass("border-2")
                            setAnswerFourClass("border-2")

                            setAnswer(questions[questionNumber - 1].optionA)
                        }}
                        onKeyDown={(e) => {
                            if(e.key == 'Enter') {
                                buttonClicked()
                            } 
                        }}
                    >
                        {questions[questionNumber - 1].optionA}
                    </button>

                    <button
                        className={`${answerTwoClass} border-[rgb(40,27,90)] 
                            text-[16px] rounded-[12px] text-start px-4 md:px-5 
                            py-3 md:py-4`
                        }
                        onClick={() => {
                            setAnswerOneClass("border-2")
                            setAnswerTwoClass("border-4 bg-[rgb(227,220,252)] selected")
                            setAnswerThreeClass("border-2")
                            setAnswerFourClass("border-2")

                            setAnswer(questions[questionNumber - 1].optionB)
                        }}
                        onKeyDown={(e) => {
                            if(e.key == 'Enter') {
                                buttonClicked()
                            } 
                        }}
                    >
                        {questions[questionNumber - 1].optionB}
                    </button>

                    <button
                        className={`${answerThreeClass} border-[rgb(40,27,90)] 
                            text-[16px] rounded-[12px] text-start px-4 md:px-5 
                            py-3 md:py-4`
                        }
                        onClick={() => {
                            setAnswerOneClass("border-2")
                            setAnswerTwoClass("border-2")
                            setAnswerThreeClass("border-4 bg-[rgb(227,220,252)] selected")
                            setAnswerFourClass("border-2")

                            setAnswer(questions[questionNumber - 1].optionC)
                        }}
                        onKeyDown={(e) => {
                            if(e.key == 'Enter') {
                                buttonClicked()
                            } 
                        }}
                    >
                        {questions[questionNumber - 1].optionC}
                    </button>

                    <button
                        className={`${answerFourClass} border-[rgb(40,27,90)] 
                            text-[16px] rounded-[12px] text-start px-4 md:px-5 
                            py-3 md:py-4`
                        }
                        onClick={() => {
                            setAnswerOneClass("border-2")
                            setAnswerTwoClass("border-2")
                            setAnswerThreeClass("border-2")
                            setAnswerFourClass("border-4 bg-[rgb(227,220,252)] selected")

                            setAnswer(questions[questionNumber - 1].optionD)
                        }}
                        onKeyDown={(e) => {
                            if(e.key == 'Enter') {
                                buttonClicked()
                            } 
                        }}
                    >
                        {questions[questionNumber - 1].optionD}
                    </button>
                </div>

                <button
                    className="border-2 border-[rgb(40,27,90)] 
                        active:bg-[rgb(227,220,252)] text-[16px] font-semibold 
                        rounded-[12px] text-center px-4 py-3 mt-[10px]"
                    onClick={() => {
                        buttonClicked()
                    }}
                >
                    {questionNumber == 10 ? 'Finish quiz' : 'Next question'}
                </button>
            </div>
        </div>
    )
}