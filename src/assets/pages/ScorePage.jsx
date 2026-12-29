import { useState, useEffect } from  'react' 
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'

import { supabase } from "../../lib/supabase"
import { useApplicant } from '../../App'
import { questions } from '../../../json/question.json'

export default function ScorePage() {
    const navigate = useNavigate()

    const { applicantId } = useApplicant()
    const [score, setScore] = useState(0)

    const [one, setOne] = useState('')
    const [two, setTwo] = useState('')
    const [three, setThree] = useState('')
    const [four, setFour] = useState('')
    const [five, setFive] = useState('')
    const [six, setSix] = useState('')
    const [seven, setSeven] = useState('')
    const [eight, setEight] = useState('')
    const [nine, setNine] = useState('')
    const [ten, setTen] = useState('')

    async function read() {
        const {data, error} = await supabase
            .from("applicants")
            .select("*")
            .eq("id", applicantId)
            .single()
        if(error) {
            toast.error("Could not get score due to", error.message)
        }

        setScore(data.score)

        setOne(data.one)
        setTwo(data.two)
        setThree(data.three)
        setFour(data.four)
        setFive(data.five)
        setSix(data.six)
        setSeven(data.seven)
        setEight(data.eight)
        setNine(data.nine)
        setTen(data.ten)
    }
    
    useEffect(() => {
        read()
    }, [])

    return(
        <div 
            className="min-h-[757px] pt-[93px] text-[rgb(40,27,90)] 
                md:mb-[40px] "
        >
            <div 
                className="flex flex-col gap-[12px] items-center mx-[16px] 
                    md:mx-[137.5px] my-[20px] md:my-[8px] px-5 md:px-9 py-3 
                    md:py-7 bg-white border-2 md:border-3 border-[rgb(40,27,90)] 
                    rounded-[18px] md:rounded-[24px] min-h-[667px] 
                    shadow-[0.25rem_0.25rem_0rem_0rem_rgb(40,27,90)] 
                    md:shadow-[0.5rem_0.5rem_0rem_0rem_rgb(40,27,90)]"
            >
                <h1 className="text-[24px] md:text-[36px] font-semibold">
                    Nice work!
                </h1>

                <img    
                    src="/imga.png" 
                    alt="score"
                    className="w-[175px] md:w-[200px] h-[175px] md:h-[200px] 
                        border"    
                />

                <h2>
                    You got 
                        { 
                            ( (score > 90) && ' 10 ' ) ||
                            ( (score > 80) && ' 9 ' ) || 
                            ( (score > 70) && ' 8 ' ) || 
                            ( (score > 60) && ' 7 ' ) || 
                            ( (score > 50) && ' 6 ' ) || 
                            ( (score > 40) && ' 5 ' ) || 
                            ( (score > 30) && ' 4 ' ) || 
                            ( (score > 20) && ' 3 ' ) || 
                            ( (score > 10) && ' 2 ' ) || 
                            ( (score > 0) && ' 1 ' ) || 
                            ( (score == 0) && ' 0 ' ) 
                        } 
                    questions right.
                </h2>

                <div 
                    className="flex flex-col gap-[10px] mt-[12px] md:mt-[24px] 
                        w-full"
                >
                    <div className="flex justify-between">
                        <h3 className="text-[15px] font-medium">Question 1</h3>

                        <h3 className="text-[15px] font-semibold"> { (one == questions[0].correctAnswer) ? 'Correct' : 'Wrong'} </h3>
                    </div>

                    <hr className="text-gray-200"/>

                    <div className="flex justify-between">
                        <h3 className="text-[15px] font-medium">Question 2</h3>

                        <h3 className="text-[15px] font-semibold"> { (two == questions[1].correctAnswer) ? 'Correct' : 'Wrong'} </h3>
                    </div>

                    <hr className="text-gray-200"/>

                    <div className="flex justify-between">
                        <h3 className="text-[15px] font-medium">Question 3</h3>

                        <h3 className="text-[15px] font-semibold"> { (three == questions[2].correctAnswer) ? 'Correct' : 'Wrong'} </h3>
                    </div>

                    <hr className="text-gray-200"/>

                    <div className="flex justify-between">
                        <h3 className="text-[15px] font-medium">Question 4</h3>

                        <h3 className="text-[15px] font-semibold"> { (four == questions[3].correctAnswer) ? 'Correct' : 'Wrong'} </h3>
                    </div>

                    <hr className="text-gray-200"/>

                    <div className="flex justify-between">
                        <h3 className="text-[15px] font-medium">Question 5</h3>

                        <h3 className="text-[15px] font-semibold"> { (five == questions[4].correctAnswer) ? 'Correct' : 'Wrong'} </h3>
                    </div>

                    <hr className="text-gray-200"/>

                    <div className="flex justify-between">
                        <h3 className="text-[15px] font-medium">Question 6</h3>

                        <h3 className="text-[15px] font-semibold"> { (six == questions[5].correctAnswer) ? 'Correct' : 'Wrong'} </h3>
                    </div>

                    <hr className="text-gray-200"/>

                    <div className="flex justify-between">
                        <h3 className="text-[15px] font-medium">Question 7</h3>

                        <h3 className="text-[15px] font-semibold"> { (seven == questions[6].correctAnswer) ? 'Correct' : 'Wrong'} </h3>
                    </div>

                    <hr className="text-gray-200"/>

                    <div className="flex justify-between">
                        <h3 className="text-[15px] font-medium">Question 8</h3>

                        <h3 className="text-[15px] font-semibold"> { (eight == questions[7].correctAnswer) ? 'Correct' : 'Wrong'} </h3>
                    </div>

                    <hr className="text-gray-200"/>

                    <div className="flex justify-between">
                        <h3 className="text-[15px] font-medium">Question 9</h3>

                        <h3 className="text-[15px] font-semibold"> { (nine == questions[8].correctAnswer) ? 'Correct' : 'Wrong'} </h3>
                    </div>

                    <hr className="text-gray-200"/>

                    <div className="flex justify-between">
                        <h3 className="text-[15px] font-medium">Question 10</h3>

                        <h3 className="text-[15px] font-semibold"> { (ten == questions[9].correctAnswer) ? 'Correct' : 'Wrong'} </h3>
                    </div>

                    <hr className="text-gray-200"/>
                </div>

                <div 
                    className="md:flex md:gap-[12px] w-full mt-[10px] md:mt-[14px]
                        md:mb-[8px]"
                >
                    <button
                        className="border-2 border-[rgb(40,27,90)] w-full 
                            py-3 font-semibold rounded-[12px] 
                            hover:bg-[rgb(40,27,90)] active:bg-[rgb(40,27,90)] 
                            hover:text-white active:text-white "
                        onClick={() => {navigate("/quiz-page")}}
                    >
                        Play again
                    </button>

                    <button
                        className="border-2 border-[rgb(40,27,90)] max-md:mt-[12px] 
                            w-full py-3 font-semibold rounded-[12px] 
                            hover:bg-[rgb(40,27,90)] active:bg-[rgb(40,27,90)] 
                            hover:text-white active:text-white "
                        onClick={() => {navigate("/")}}
                    >
                        Back to home
                    </button>
                </div>
            </div>
        </div>
    )
}