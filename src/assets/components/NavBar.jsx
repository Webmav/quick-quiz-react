import { NavLink, useLocation } from 'react-router-dom'

export default function NavBar() {
    const location = useLocation()
    console.log(location.pathname)

    return(
        <>
            { (location.pathname == '/') 
            ? (
                <nav 
                    className="fixed flex max-md:flex-col items-start justify-between 
                        md:items-center bg-[rgb(40,27,90)] font-semibold text-white 
                        w-full h-[93px] md:h-[62.5px] px-[20px] max-md:py-[12px] 
                        max-md:pb-[20px] md:px-[60px] "
                >
                    <h1 className="text-[18px] md:text-[24px] ">Quiz Time</h1>

                    <div className="flex gap-[87.5px] md:gap-[25px]">
                        <a href="#hero">
                            Play
                        </a>

                        <a href="#how-it-works">
                            How it works
                        </a>

                        <a href="#footer">
                            About
                        </a>
                    </div>
                </nav>
            )
            : (
                <nav 
                    className="fixed flex max-md:flex-col items-start justify-between 
                        md:items-center bg-[rgb(40,27,90)] font-semibold text-white 
                        w-full h-[93px] md:h-[62.5px] px-[20px] max-md:py-[12px] 
                        max-md:pb-[20px] md:px-[60px] "
                >
                    <h1 className="text-[18px] md:text-[24px] ">Quiz Time</h1>

                    <div className="gap-[87.5px] max-md:text-[15px] md:gap-[25px]">
                        <NavLink to="/">
                            Home
                        </NavLink>
                    </div>
                </nav>
            )}
            </>
    )
}

//rgb(40,27,90)
//rgb(227,220,252)