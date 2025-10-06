import styles from './AppLayout.module.css'
import Cities from '../Components/Cities'
import Map from '../Components/Map'
function AppLayout({onSetCords}){
    return (
        <div className={styles.app}>
           <Cities/>
           <Map onSetCords={onSetCords}/>
        </div>
    )
}
export default AppLayout