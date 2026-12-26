export default function ScorePage() {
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
                    src="//local" 
                    alt="score"
                    className="w-[175px] md:w-[200px] h-[175px] md:h-[200px] 
                        border"    
                />

                <h2>You got four questions right.</h2>

                <div 
                    className="flex flex-col gap-[10px] mt-[12px] md:mt-[24px] 
                        w-full"
                >
                    <div className="flex justify-between">
                        <h3 className="text-[15px] font-medium">Question 1</h3>

                        <h3 className="text-[15px] font-semibold">Correct</h3>
                    </div>

                    <hr className="text-gray-200"/>

                    <div className="flex justify-between">
                        <h3 className="text-[15px] font-medium">Question 2</h3>

                        <h3 className="text-[15px] font-semibold">Correct</h3>
                    </div>

                    <hr className="text-gray-200"/>

                    <div className="flex justify-between">
                        <h3 className="text-[15px] font-medium">Question 3</h3>

                        <h3 className="text-[15px] font-semibold">Wrong</h3>
                    </div>

                    <hr className="text-gray-200"/>

                    <div className="flex justify-between">
                        <h3 className="text-[15px] font-medium">Question 4</h3>

                        <h3 className="text-[15px] font-semibold">Correct</h3>
                    </div>

                    <hr className="text-gray-200"/>

                    <div className="flex justify-between">
                        <h3 className="text-[15px] font-medium">Question 5</h3>

                        <h3 className="text-[15px] font-semibold">Correct</h3>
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
                    >
                        Play again
                    </button>

                    <button
                        className="border-2 border-[rgb(40,27,90)] max-md:mt-[12px] 
                            w-full py-3 font-semibold rounded-[12px] 
                            hover:bg-[rgb(40,27,90)] active:bg-[rgb(40,27,90)] 
                            hover:text-white active:text-white "
                    >
                        Back to home
                    </button>
                </div>
            </div>
        </div>
    )
}