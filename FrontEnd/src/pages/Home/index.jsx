import { Link } from 'react-router-dom'

export default function Page() {
    return (
        <div>
            <h2>Home page</h2>
            <Link to='/about'> About </Link>
        </div>
    )
}