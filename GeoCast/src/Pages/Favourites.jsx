import PageNav from "../Components/PageNav"
import styles from './Favourites.module.css'


function Favourites() {
    return (
        <div className={styles.favourites}>
            <PageNav/>
            <main className={styles.cardContainer}>
                 
                <div className={styles.card}>
                    <div className={styles.frost}></div>
                    <h2>🌍 Nairobi</h2>
                    <h3>Kenya <small>KE</small></h3>
                    <p> 📅 2005/05/19</p>
                    <p>🌡️ 28°C  |  🌧️ Rainy, Cloudy</p>
                    <button>❤️ Remove</button>
                </div>
                 <div className={styles.card}>
                    <div className={styles.frost}></div>
                    <h2>🌍 Nairobi</h2>
                    <h3>Kenya <small>KE</small></h3>
                    <p> 📅 2005/05/19</p>
                    <p>🌡️ 28°C  |  🌧️ Rainy, Cloudy</p>
                    <button>❤️ Remove</button>
                </div>
                 <div className={styles.card}>
                    <div className={styles.frost}></div>
                    <h2>🌍 Nairobi</h2>
                    <h3>Kenya <small>KE</small></h3>
                    <p> 📅 2005/05/19</p>
                    <p>🌡️ 28°C  |  🌧️ Rainy, Cloudy</p>
                    <button>❤️ Remove</button>
                </div>
                 <div className={styles.card}>
                    <div className={styles.frost}></div>
                    <h2>🌍 Nairobi</h2>
                    <h3>Kenya <small>KE</small></h3>
                    <p> 📅 2005/05/19</p>
                    <p>🌡️ 28°C  |  🌧️ Rainy, Cloudy</p>
                    <button>❤️ Remove</button>
                </div>
            </main>

        </div>
    )
}
export default Favourites