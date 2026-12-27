import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'

import { supabase } from '../../lib/supabase';
import QuizCard from '../components/QuizPage/QuizCard';
import { useApplicant } from '../../App';

export default function QuizPage() {
    const [submits, setSubmits] = useState('')
    const [score, setScore] = useState(0)
    const { applicantId } = useApplicant()
    const navigate = useNavigate()
    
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
    let tenn;

    function submittedArray( array ) {
        if(submits == '') {
            setSubmits(`${array}`)
        } else {
            setSubmits(submits+ `${array}`)
        }
    }

    // async function read() {
    //     const {data, error} = await supabase
    //         .from("applicants")
    //         .select("*")
    //         .eq("id", 1002)
    //         .single()

    //     setOne(data.one)
    //     setTwo(data.two)
    //     setThree(data.three)
    //     setFour(data.four)
    //     setFifth(data.five)
    //     setSix(data.six)
    //     setSeven(data.seven)
    //     setEight(data.eight)
    //     setNine(data.nine)
    //     setTen(data.ten)
    // }
    
    // useEffect(() => { read() }, [submits])

    function answers(ans) {
        if(submits == '') {
            setOne(ans)
        } else if(submits.split('').includes('1') && submits.length == 1) {
            setTwo(ans)
        } else if(submits.split('').includes('2') && submits.length == 2) {
            setThree(ans)
        } else if(submits.split('').includes('3') && submits.length == 3) {
            setFour(ans)
        } else if(submits.split('').includes('4') && submits.length == 4) {
            setFive(ans)
        } else if(submits.split('').includes('5') && submits.length == 5) {
            setSix(ans)
        } else if(submits.split('').includes('6') && submits.length == 6) {
            setSeven(ans)
        } else if(submits.split('').includes('7') && submits.length == 7) {
            setEight(ans)
        } else if(submits.split('').includes('8') && submits.length == 8) {
            setNine(ans)
        } else if(submits.split('').includes('9') && submits.length == 9) {
            setTen(ans)
            tenn = ans
        }
    }

    function scored(numb) {
        setScore(score + numb)
    }

    async function finished(x, lastAns = tenn, lastScore = score) {
        if(x == true) {
            const { data, error } = await supabase
                .from("applicants")
                .update({
                    one,
                    two,
                    three,
                    four,
                    five,
                    six,
                    seven,
                    eight,
                    nine,
                    ten: lastAns,
                    score: lastScore,
                })
                .eq("id", applicantId)
                .select('*')
        }

        navigate("/score-page")
    }

    return(
        <div>
            { submits == '' && (<QuizCard questionNumber={1} submitted={submittedArray} score={scored} submittedAnswer={answers} /> ) } 

            { (submits.split('').includes('1') && submits.length == 1) && (<QuizCard questionNumber={2} submitted={submittedArray} score={scored} submittedAnswer={answers} /> ) } 
            
            { (submits.split('').includes('2') && submits.length == 2) && (<QuizCard questionNumber={3} submitted={submittedArray} score={scored} submittedAnswer={answers} /> ) } 

            { (submits.split('').includes('3') && submits.length == 3) && (<QuizCard questionNumber={4} submitted={submittedArray} score={scored} submittedAnswer={answers} /> ) } 

            { (submits.split('').includes('4') && submits.length == 4) && (<QuizCard questionNumber={5} submitted={submittedArray} score={scored} submittedAnswer={answers} /> ) } 

            { (submits.split('').includes('5') && submits.length == 5) && (<QuizCard questionNumber={6} submitted={submittedArray} score={scored} submittedAnswer={answers} /> ) } 

            { (submits.split('').includes('6') && submits.length == 6) && (<QuizCard questionNumber={7} submitted={submittedArray} score={scored} submittedAnswer={answers} /> ) } 

            { (submits.split('').includes('7') && submits.length == 7) && (<QuizCard questionNumber={8} submitted={submittedArray} score={scored} submittedAnswer={answers} /> ) } 

            { (submits.split('').includes('8') && submits.length == 8) && (<QuizCard questionNumber={9} submitted={submittedArray} score={scored} submittedAnswer={answers} /> ) } 

            { (submits.split('').includes('9') && submits.length == 9) && (<QuizCard questionNumber={10} submitted={submittedArray} score={scored} submittedAnswer={answers} quizFinished={finished}/> ) } 
        </div>
    )
}