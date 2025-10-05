import styles from './HomePage.module.css'
import Logo from '../Components/Logo'
import PageNav from '../Components/PageNav'
import { useNavigate } from 'react-router-dom'
function HomePage(){
    const navigate = useNavigate()
    return (
        <main className={styles.homepage}>
            <header>
                <PageNav/>
            </header>
            <section>
                <h1>Your Interactive City Weather Explorer</h1>
                <p>From Nairobi to New York, explore global cities <br/>and <span>check their weather forecasts</span> in just one click. Our <span>interactive map</span> lets you discover new destinations,<br/> view live conditions, and keep track of the places you’ve explored. Whether you’re planning your next trip, curious about global weather patterns, <br/>or simply love exploring, this tool brings the world closer to you.</p>
                 <button 
                 className={styles.explorebtn}
                onClick={() => navigate('/app')}
                 >Start Exploring</button>
            </section>
           

        </main>
    )
}
export default HomePage