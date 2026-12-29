import { useApplicant } from '../../App'
import { supabase } from '../../lib/supabase'
import { toast } from 'react-toastify'

import Hero from '../components/HomePage/Hero';

export default function HomePage() {
    const { settingApplicantId } = useApplicant()

    async function newApplicant(newApplicant) {
        const {data, error} = await supabase
            .from("applicants")
            .insert(newApplicant)
            .select()
            .single()
        toast.success("New applicant created successfully")

        if(error) {
            console.error("Could not save applicant : ", error.message)
            toast.error(`Could not save applicant`, error.message)
            return
        }

        settingApplicantId(data.id)
    }

    return(
        <div className="pt-[93px] min-h-[650px] text-[rgb(40,27,90)]">
            <Hero detailsSubmitted={newApplicant}/>

            <div 
                id="how-it-works"
                className="bg-white h-[335px] md:h-[240px] px-[25px] 
                    md:px-[220px] py-[25px] md:py-[65px]"
            >
                <h1 className="font-semibold text-[24px] ">How it works</h1>

                <ol 
                    className="flex max-md:flex-col justify-between gap-[28px] 
                        md:gap-[48px] list-decimal pl-[17px] mt-[14px]"
                >
                    <li>
                        <h2 className="font-semibold text-[19px]">
                            Add your details
                        </h2> 

                        <h3 
                            className=" text-[15.5px] md:text-[14.5px] 
                                font-medium"
                        >
                            Enter your name and email to begin.
                        </h3>
                    </li>

                    <li>
                        <h2 className="font-semibold text-[19px]">
                            Answer five questions
                        </h2>

                        <h3 
                            className=" text-[15.5px] md:text-[14.5px] 
                                font-medium"
                        >
                            Pick one answer, then move to the next.
                        </h3>
                    </li>

                    <li>
                        <h2 className="font-semibold text-[19px]">
                            See your score
                        </h2>

                        <h3 
                            className=" text-[15.5px] md:text-[14.5px] 
                                font-medium"
                        >
                            Find out how you did and play again.
                        </h3>
                    </li>
                </ol>
            </div>

            <div 
                className="flex flex-col gap-[18px] justify-center items-center 
                    min-h-[217.5px] md:min-h-[282px] px-[20px]"
            >
                <h1 
                    className="text-[24px] font-semibold"
                >
                    Ready to try?
                </h1>

                <h3 
                    className="text-[16px] font-medium"
                >
                    It is short, free and works on any screen.
                </h3>

                <a 
                    href="#hero"
                    className="text-[16px] bg-[rgb(40,27,90)] px-8 py-3 
                        text-white rounded-[12px] font-semibold max-md:w-full 
                        text-center"
                >
                    Start the quiz
                </a>
            </div>
        </div>
    )
}