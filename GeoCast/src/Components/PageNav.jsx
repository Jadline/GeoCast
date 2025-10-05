import { NavLink } from "react-router-dom"
import styles from './PageNav.module.css'
import Logo from "./Logo"
function PageNav() {
    return (
        <div className={styles.pagenav}>
           <h1> <Logo/></h1>
        <nav className={styles.nav}>
             
            <ul>
                <li>
                    <NavLink to='/history' className={({isActive}) => isActive ? styles.active : ""}>Journey Log</NavLink>
                </li>
                 <li>
                    <NavLink to='/favourites' className={({isActive}) => isActive ? styles.active : ""}>Favourites</NavLink>
                </li>
                <li className={styles.cta}>
                    <NavLink to='/login'>Login</NavLink>
                </li>
               
            </ul>
        </nav>
        </div>
    )
}
export default PageNav