import styles from './Cities.module.css'
import AppNav from './AppNav'
import Logo from './Logo'
import CityItem from './CityItem'
import { useEffect } from 'react'
function Cities ({mapCords,cities,onhandledeleteCity,onhandleFavourites}) {
//    console.log("Cities received:", cities);

    
    return (
        <div className={styles.cities}>
            <div className={styles.appheader}>
                <h1> <Logo/></h1>
                <AppNav/>
           
            </div>
            <section>
                <div className={styles.input}>
                    <input type='text' placeholder='Search City'/>
                </div>
                <ul className={styles.citylist}>
                   {cities?.map((city) => (
                     <CityItem 
                     key={city.id} 
                     citydata={city}
                     onhandledeleteCity={onhandledeleteCity}
                      onhandleFavourites={ onhandleFavourites}
                     />
                   ))}
                   
                </ul>
            </section>
        </div>
    )
}
export default Cities