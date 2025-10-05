import { Link } from 'react-router-dom'
import styles from './Logo.module.css'
function Logo() {
    return (
      <Link  className={styles.logo} to='/'>
        
            <div>G</div>
            <h1>GeoCast</h1>      
      </Link>
    )
}
export default Logo