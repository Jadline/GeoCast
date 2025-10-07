import styles from './FavCard.module.css'
import { getCountryName } from '../helpers/country'
function FavCard({favdata,onhandleDeleteFav}){
    const {id,city,country_code,date,temperature,weather} = favdata
    return(
         <div className={styles.card}>
                            <div className={styles.frost}></div>
                            <h2>🌍 {city}</h2>
                            <h3>{getCountryName(country_code)} <small>{country_code}</small></h3>
                            <p> 📅 {date}</p>
                            <p>🌡️ {temperature} |  🌧️ {weather}</p>
                            <button onClick={() => onhandleDeleteFav(id)}>❤️ Remove</button>
            </div>
    )
}
export default FavCard