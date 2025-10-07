import styles from './HistoryRow.module.css'
import { getCountryName } from '../helpers/country'
function HistoryRow({record,selectedIDS,setSelectedIDS}){
    console.log('the history is',record)
    const {time,date,city,temperature,weather,country_code,id} = record
    return(
        <div className={`${styles.cells} ${styles.grid}`}>
          <div className={styles.cell}>
            <input 
            type='checkbox'
            checked = {selectedIDS.includes(id)}
            onChange={(e) => {
                if(e.target.checked) {
                    setSelectedIDS((prev) => [...prev,id])
                }
                else {
                    setSelectedIDS((prev) => prev.filter((selectedid) => selectedid !== id))
                }
            }}
            />
        </div>
        <div className={styles.cell}>{city}</div>
        <div className={styles.cell}>{getCountryName(country_code)}</div>
        <div className={styles.cell}>{date}</div>
        <div className={styles.cell}>{time}</div>
        <div className={styles.cell}>{temperature}<sup>o</sup>C</div>
        <div className={styles.cell}>{weather}</div>
        </div>
    )
}
export default HistoryRow