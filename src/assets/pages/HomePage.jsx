export default function HomePage() {
    return(
        <div className="min-h-[650px] text-[rgb(40,27,90)]">
            <div 
                id="hero" 
                className="flex min-h-[685px] justify-between items-center 
                    px-[50px] "
            >
                <div>
                    <h1 
                        className="text-[75px] font-semibold max-w-[350px] 
                            leading-[72.5px] "
                    >
                        Test what you know
                    </h1>

                    <h2 
                        className="text-[20px] mt-[20px] max-w-[350px]"
                    >
                        Five quick questions. Add your details, pick your 
                        answers and see your score.
                    </h2>
                </div>

                <div 
                    className="flex flex-col gap-[2.5px] w-[400px] h-[350px] 
                        border-3 border-[rgb(40,27,90)] rounded-[22px] 
                        bg-white px-[37.5px] py-[27.5px] 
                        shadow-[0.5rem_0.5rem_0rem_0rem_rgb(40,27,90)] "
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








            <div className="bg-white">
                <h1>How it works</h1>

                <ol className="list-decimal">
                    <li>
                        Add your details
                        <p>Enter your name and email to begin.</p>
                    </li>

                    <li>
                        Answer five questions
                        <p>Pick one answer, then move to the next.</p>
                    </li>

                    <li>
                        See your score
                        <p>Find out how you did and play again.</p>
                    </li>
                </ol>
            </div>

            <div>
                <h1>Ready to try?</h1>

                <h3>It is short, free and works on any screen.</h3>

                <button>Start the quiz</button>
            </div>
        </div>
    )
}