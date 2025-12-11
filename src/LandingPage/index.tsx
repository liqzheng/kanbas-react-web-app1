import { Link } from 'react-router-dom';

export default function LandingPage() {
    return (
        <div>
            <ul>
                <li><Link to="/Labs">Labs</Link></li>
                <li><Link to="/Kanbas">Kanbas</Link></li>
            </ul>
        </div>
    );
}