import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

export default function Hero({ detailsSubmitted }) {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const navigate = useNavigate()

    function buttonClicked() {
        if(!name || !email) {
            toast.warning("Please enter name and email to continue")
            return;
        } else if(!emailRegex.test(email)) {
            toast.warning("Please enter a valid email")
            return;
        }
        
        const newApplicant = {
            name,
            email,
        }
        
        setName("")
        setEmail("")
        detailsSubmitted(newApplicant)
        
        navigate("/quiz-page")
    }

    return(
        <div 
            id="hero" 
            className="flex max-md:flex-col min-h-[475px] md:min-h-[655px] 
                md:justify-between items-center px-[15px] md:px-[50px] 
                md:mx-[135px] scroll-mt-[93px]"
        >
            <div className="flex flex-col max-md:items-center">
                <h1 
                    className="text-[38px] md:text-[80px] font-semibold 
                        max-w-[350px] leading-[40px] md:leading-[72.5px] 
                        pt-[15px]  "
                >
                    Test what you know
                </h1>

                <h2 
                    className="text-[16px] md:text-[18px] text-start
                        max-md:mt-[10px] md:mt-[20px] max-w-[300px] 
                        md:max-w-[350px]"
                >
                    Five quick questions. Add your details, pick your answers 
                    and see your score.
                </h2>
            </div>

            <div 
                className="flex flex-col gap-[2.5px] max-md:mt-[18px] w-[350px]
                    md:w-[450px] h-[325px] md:h-[350px] border-2 
                    md:border-3 border-[rgb(40,27,90)] rounded-[22px] 
                    bg-white px-[22.5px] md:px-[37.5px] py-[12.5px] 
                    md:py-[27.5px]  shadow-[0.25rem_0.25rem_0rem_0rem_rgb(40,27,90)] 
                    md:shadow-[0.5rem_0.5rem_0rem_0rem_rgb(40,27,90)] "
            >
                <h1 className="font-semibold text-[24px] ">
                    Your details
                </h1>

                <h2 className="text-[16px] font-semibold mt-[12px]">
                    Name
                </h2>

                <input 
                    type="text" 
                    name="name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={(e) => {
                        if(e.key == "Enter") {
                            buttonClicked()
                        }
                    }}
                    className="border-2 border-[rgb(40,27,90)] 
                        rounded-[12px] px-5 py-3 text-[rgb(40,27,90)]
                        font-medium "
                />

                <h2 className="text-[16px] font-semibold mt-[9.5px]">
                    Email
                </h2>

                <input 
                    type="text" 
                    name="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => {
                        if(e.key == "Enter") {
                            buttonClicked();
                        }
                    }}
                    className="border-2 border-[rgb(40,27,90)] 
                        rounded-[12px] px-5 py-3 text-[rgb(40,27,90)]
                        font-medium "
                />

                <button 
                    className="border-2 border-[rgb(40,27,90)] 
                        bg-yellow-400 active:bg-yellow-500 rounded-[12px] px-5 py-3 mt-[12px] 
                        font-semibold"
                    onClick={buttonClicked}
                >
                    Start quiz
                </button>
            </div>
        </div>
    )
}