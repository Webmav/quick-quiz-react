export default function HomePage() {
    return(
        <div className="pt-[93px] min-h-[650px] text-[rgb(40,27,90)]">
            <div 
                id="hero" 
                className="flex max-md:flex-col min-h-[475px] md:min-h-[685px] 
                    md:justify-between items-center px-[15px] md:px-[50px]
                     "
            >
                <div className="flex flex-col max-md:items-center">
                    <h1 
                        className="text-[38px] md:text-[75px] font-semibold 
                            max-w-[350px] leading-[40px] md:leading-[72.5px] 
                            pt-[15px]  "
                    >
                        Test what you know
                    </h1>

                    <h2 
                        className="text-[16px] md:text-[20px] text-center
                            max-md:mt-[10px] md:mt-[20px] max-w-[300px] 
                            md:max-w-[350px]"
                    >
                        Five quick questions. Add your details, pick your answers 
                        and see your score.
                    </h2>
                </div>

                <div 
                    className="flex flex-col gap-[2.5px] max-md:mt-[18px] w-[350px]
                        md:w-[400px] h-[325px] md:h-[350px] border-2 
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
                        className="border-2 border-[rgb(40,27,90)] 
                            rounded-[12px] px-5 py-3 text-[rgb(40,27,90)]
                            font-medium "
                    />

                    <button 
                        className="border-2 border-[rgb(40,27,90)] 
                            bg-yellow-400 rounded-[12px] px-5 py-3 mt-[12px] 
                            font-semibold"
                    >
                        Start quiz
                    </button>
                </div>
            </div>

            <div 
                id="how-it-works"
                className="bg-white max-md:h-[335px] md:min-h-[260px] px-[25px] 
                    md:px-[50px] py-[25px]"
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
                            className="md:max-w-[250px] text-[15.5px] md:text-[14.5px] 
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
                            className="md:max-w-[250px] text-[15.5px] md:text-[14.5px] 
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
                            className="md:max-w-[250px] text-[15.5px] md:text-[14.5px] 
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
                        text-white rounded-[12px] font-semibold w-full text-center
                         "
                >
                    Start the quiz
                </a>
            </div>
        </div>
    )
}