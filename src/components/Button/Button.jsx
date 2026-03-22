import './Button.css'

export default function Button({children, onClick, isActive}) {



    return (
        <button 
            className= {isActive ? 'naruto-button active': 'naruto-button'}
            onClick={onClick}
        >
            {children}
        </button>
    )
} 