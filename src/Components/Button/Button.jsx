import './Button.css'
function Button({ children, styles }) {
    const {bg, border, color} = styles
    return (
        <button className={`util-btn rounded-full py-2 px-6 text-[1.2vw] cursor-pointer ${color} ${bg} ${border}`}>
            {children}
        </button>
    )
}

export default Button