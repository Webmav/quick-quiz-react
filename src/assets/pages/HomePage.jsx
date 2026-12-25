export default function HomePage() {
    return(
        <div className="min-h-[665px]">
            <div className="flex">
                <div>
                    <h1>Test what you know</h1>
                    <h2>Five quick questions. Add your details, pick your answers
                        and see your score.</h2>
                </div>

                <div className="flex flex-col w-[250px] h-[250px] border ">
                    Name
                    <input type="text" name="name" />
                    Email
                    <input type="text" name="email" />
                    <button>Start quiz</button>
                </div>
            </div>

            <div>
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