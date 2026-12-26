export default function Footer() {
    return(
        <footer 
            id="footer"
            className="flex max-md:flex-col justify-between items-center w-full 
                h-[95px] md:h-[67px] bg-[rgb(40,27,90)] text-white px-[25px] 
                max-md:py-[20px] md:px-[60px]"
        >
            <h1>Made by Munawar Ali</h1>

            <a
                href="https://github.com/Webmav"
                target="_blank"
            >
                GitHub: Webmav
            </a>
        </footer>
    )
}