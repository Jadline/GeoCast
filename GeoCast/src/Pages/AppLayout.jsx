import styles from './AppLayout.module.css'
import Cities from '../Components/Cities'
import Map from '../Components/Map'
function AppLayout(){
    return (
        <div className={styles.app}>
           <Cities/>
           <Map/>
        </div>
    )
}
export default AppLayout