import PageNav from "../Components/PageNav"
import styles from './History.module.css'
import { FaFilter } from "react-icons/fa"
function History() {
    return (
        <div className={styles.history}>
            <PageNav/>
            <div class={styles.filterbuttons}>
                <button>
                    Add to favourites
                </button>
                <button>
                    <FaFilter/>Filter
                </button>
            </div>
            <section className={styles.tablesection}>
                <div className={styles['table-grid']}>
                    <div className={`${styles.headers} ${styles.grid}`}>
                    <div className={styles.header}></div>
                    <div className={styles.header}>City</div>
                    <div className={styles.header}>Country</div>
                    <div className={styles.header}>Date</div>
                    <div className={styles.header}>Temperature</div>
                    <div className={styles.header}>Weather Conditions</div>
                    </div>
                    <div className={`${styles.cells} ${styles.grid}`}>
                        <div className={styles.cell}>
                            <input type='checkbox'/>
                        </div>
                        <div className={styles.cell}>Nairobi</div>
                        <div className={styles.cell}>Kenya</div>
                        <div className={styles.cell}>2025/05/19</div>
                        <div className={styles.cell}>28<sup>o</sup>C</div>
                        <div className={styles.cell}>rainy,cloudy</div>

                    </div>
                     <div className={`${styles.cells} ${styles.grid}`}>
                          <div className={styles.cell}>
                            <input type='checkbox'/>
                        </div>
                        <div className={styles.cell}>Nairobi</div>
                        <div className={styles.cell}>Kenya</div>
                        <div className={styles.cell}>2025/05/19</div>
                        <div className={styles.cell}>28<sup>o</sup>C</div>
                        <div className={styles.cell}>rainy,cloudy</div>

                    </div>
                     <div className={`${styles.cells} ${styles.grid}`}>
                          <div className={styles.cell}>
                            <input type='checkbox'/>
                        </div>
                        <div className={styles.cell}>Nairobi</div>
                        <div className={styles.cell}>Kenya</div>
                        <div className={styles.cell}>2025/05/19</div>
                        <div className={styles.cell}>28<sup>o</sup>C</div>
                        <div className={styles.cell}>rainy,cloudy</div>

                    </div>
                     <div className={`${styles.cells} ${styles.grid}`}>
                          <div className={styles.cell}>
                            <input type='checkbox'/>
                        </div>
                        <div className={styles.cell}>Nairobi</div>
                        <div className={styles.cell}>Kenya</div>
                        <div className={styles.cell}>2025/05/19</div>
                        <div className={styles.cell}>28<sup>o</sup>C</div>
                        <div className={styles.cell}>rainy,cloudy</div>

                    </div>
                </div>
                <div>

                </div>
            {/* <table>
                <thead>
                    <tr>
                        <td>City</td>
                        <td>Country</td>
                        <td>Date</td>
                        <td>Temperature</td>
                        <td>Weather Conditions</td>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Nairobi </td>
                        <td>Kenya</td>
                        <td>2000/05/19</td>
                        <td>28<sup>o</sup>C</td>
                        <td>Rain,cloudy</td>
                    </tr>
                </tbody>
            </table> */}
            </section>
            </div>
    )
}
export default History