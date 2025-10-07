import styles from './AppLayout.module.css'
import Cities from '../Components/Cities'
import Map from '../Components/Map'
function AppLayout({onSetCords,mapCords,cities,onhandledeleteCity, onhandleFavourites}){
    return (
        <div className={styles.app}>
           <Cities
           mapCords={mapCords}
           cities={cities}
           onhandledeleteCity={onhandledeleteCity}
           onhandleFavourites={onhandleFavourites}
           />
           <Map onSetCords={onSetCords}/>
        </div>
    )
}
export default AppLayout