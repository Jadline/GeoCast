import PageNav from "../Components/PageNav"
import styles from './Favourites.module.css'
import FavCard from "../Components/FavCard"

function Favourites({favourites,onhandleDeleteFav}) {
    console.log('received favourites',favourites)
    return (
        <div className={styles.favourites}>
            <PageNav/>
            <main className={styles.cardContainer}>
                {favourites?.map((fav) => (
                    <FavCard 
                    key={fav.id}
                     favdata ={fav}
                     onhandleDeleteFav ={onhandleDeleteFav}
                     />
                ))}
                 
               
               
            </main>

        </div>
    )
}
export default Favourites