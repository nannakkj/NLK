import './Header.css'
import { Link } from 'react-router-dom'

export default function Header () {
    return (
        <header className='header'>
            <div className='logo'>
                <Link to='/'>
                    <span className="logo-1">N</span>
                    <span className="logo-2">L</span>
                    <span className="logo-3">K</span>
                </Link>
            </div>
            <div className="search-bar">
                <input type="text" placeholder='Buscar XXX' />
                <div className="location">
                    <button className="search-btn">
                        <ion-icon name="search-outline"/>
                    </button>
                </div>
            </div>
        </header>
    )
}