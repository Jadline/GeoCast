import styles from './Cities.module.css'
import AppNav from './AppNav'
import Logo from './Logo'
import { useEffect } from 'react'
function Cities ({mapCords}) {
    
    return (
        <div className={styles.cities}>
            <div className={styles.appheader}>
                <h1> <Logo/></h1>
            <AppNav/>
           
            </div>
            <section>
                <div className={styles.input}>
                    <input type='text' placeholder='Scdearch City'/>
                </div>
                <div className={styles.city}>
                    <h3>KE</h3>
                   <p>Nairobi</p>
                   <p>East Africa</p>
                   <button>❤️</button>
                   <button>x</button>
                </div>
                <div className={styles.city}>
                   <h3>KE</h3>
                   <p>Nairobi</p>
                   <p>East Africa</p>
                   <button>❤️</button>
                   <button>x</button>
                </div>
                <div className={styles.city}>
                   <h3>KE</h3>
                   <p>Nairobi</p>
                  <p>East Africa</p>
                   <button>❤️</button>
                   <button>x</button>
                </div>
            </section>
        </div>
    )
}
export default Cities