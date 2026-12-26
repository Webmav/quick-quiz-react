import { useState } from 'react';

export default function QuizPage() {
    const [answerOneClass, setAnswerOneClass] = useState("border-2")
    const [answerTwoClass, setAnswerTwoClass] = useState("border-2")
    const [answerThreeClass, setAnswerThreeClass] = useState("border-2")
    const [answerFourClass, setAnswerFourClass] = useState("border-2")



    return(
        <div className="min-h-[757px] pt-[93px] text-[rgb(40,27,90)]">
            <div className="flex flex-col min-h-[462.5px] mx-[14px] my-[24px] px-[18px] py-[14px] border-2 border-[rgb(40,27,90)] rounded-[16px] shadow-[0.25rem_0.25rem_0rem_0rem_rgb(40,27,90)] bg-white">
                <h1 className="text-[18px] font-semibold">Question 2 of 5</h1>

                <p className="text-[14px]">======================================</p>

                <h2 className="text-[24px] font-semibold mt-[12px]">Sample question goes here?</h2>

                <div className="grid grid-col-4 my-[12px] gap-[12px]">
                    <button
                        className={`${answerOneClass} border-[rgb(40,27,90)] text-[16px] rounded-[12px] text-start px-4 py-3`}
                        onClick={() => {
                            setAnswerOneClass("border-4 bg-[rgb(227,220,252)]")
                            setAnswerTwoClass("border-2")
                            setAnswerThreeClass("border-2")
                            setAnswerFourClass("border-2")
                        }}
                    >
                        Answer A
                    </button>

                    <button
                        className={`${answerTwoClass} border-[rgb(40,27,90)] text-[16px] rounded-[12px] text-start px-4 py-3`}
                        onClick={() => {
                            setAnswerOneClass("border-2")
                            setAnswerTwoClass("border-4 bg-[rgb(227,220,252)]")
                            setAnswerThreeClass("border-2")
                            setAnswerFourClass("border-2")
                        }}
                    >
                        Answer B
                    </button>

                    <button
                        className={`${answerThreeClass} border-[rgb(40,27,90)] text-[16px] rounded-[12px] text-start px-4 py-3`}
                        onClick={() => {
                            setAnswerOneClass("border-2")
                            setAnswerTwoClass("border-2")
                            setAnswerThreeClass("border-4 bg-[rgb(227,220,252)]")
                            setAnswerFourClass("border-2")
                        }}
                    >
                        Answer C
                    </button>

                    <button
                        className={`${answerFourClass} border-[rgb(40,27,90)] text-[16px] rounded-[12px] text-start px-4 py-3`}
                        onClick={() => {
                            setAnswerOneClass("border-2")
                            setAnswerTwoClass("border-2")
                            setAnswerThreeClass("border-2")
                            setAnswerFourClass("border-4 bg-[rgb(227,220,252)]")
                        }}
                    >
                        Answer D
                    </button>
                </div>

                <button
                    className="border-2 border-[rgb(40,27,90)] active:bg-[rgb(227,220,252)] text-[16px] font-semibold rounded-[12px] text-center px-4 py-3 mt-[10px]"
                        onClick={() => {
                            setAnswerOneClass("border-2")
                            setAnswerTwoClass("border-2")
                            setAnswerThreeClass("border-2")
                            setAnswerFourClass("border-2")
                        }}
                >
                    Next question
                </button>
            </div>
        </div>
    )
}