import '../styles/navLink.css'
import { Link } from 'react-router-dom'

export default function NavLink({ children, link }) {
  return (
    <Link className='nav__link' to={link}>
      {children}
    </Link>
  )
}