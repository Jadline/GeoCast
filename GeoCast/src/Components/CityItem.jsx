import styles from './CityItem.module.css'
import { getCountryName } from '../helpers/country'
function CityItem({citydata,onhandledeleteCity, onhandleFavourites}) {
    const {city,id,country_code} = citydata
    
  
    return(
        <li className={styles.city}>
           <div className={styles.cityname}>
            <h3>{country_code}</h3>
            <p className={styles.countryname}>{getCountryName(country_code)}</p>
            <p>{city}</p>
           </div>
            <div className={styles.buttons}>
                <button
                onClick={() => onhandleFavourites(citydata)}
                >❤️</button>
                <button
                onClick={() => onhandledeleteCity(id)}
                >x</button>
            </div>
        </li>
    )
}
export default CityItem