export default function NavBar() {
    return(
        <nav 
            className="flex justify-between items-center bg-[rgb(40,27,90)]
                font-semibold text-white w-full h-[62.5px] px-[60px] "
        >
            <h1 className="text-[24px] ">Quiz Time</h1>

            <div className="flex gap-[15px]">
                <a
                    href="#"
                >
                    Play
                </a>

                <a
                    href="#"
                >
                    How it works
                </a>

                <a
                    href="#footer"
                >
                    About
                </a>
            </div>
        </nav>
    )
}

//rgb(40,27,90)
//rgb(227,220,252)
//rgb(247,203,87)