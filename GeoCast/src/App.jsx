import { useState,useEffect} from 'react'
import HomePage from './Pages/HomePage'
import {BrowserRouter,Routes,Route, Navigate} from 'react-router-dom'
import History from './Pages/History'
import Favourites from './Pages/Favourites'
import Login from './Pages/Login'
import AppLayout from './Pages/AppLayout'
import Cities from './Components/Cities'

const API_KEY = '7a01bac4efa885ec0073ac175c9e99d4';
const CUR_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'
const Forecast_BASE_URL = 'https://api.openweathermap.org/data/2.5/forecast';

function App() {
   const [mapCords,setMapCords] = useState(null);
   const [currentWeather,setCurrentWeather] = useState(null)
   const[forecast,setForecast] = useState([])
   const[isLoading,setIsLoading] = useState(false)
   const[isError,setIsError] = useState()
   const[cities,setCities] = useState([])
   const[favourites,setFavourites] = useState([])
   const[history,setHistory] = useState([])

   

   useEffect(() => {
    if(!mapCords) return;
    async function fetchWeatherData() {
      
      try{
        setIsLoading(true)
        setIsError(false)
        const[curRes,forecastRes] = await Promise.all([
           fetch(`${CUR_BASE_URL}?lat=${mapCords.lat}&lon=${mapCords.lng}&units=metric&appid=${API_KEY}`),
           fetch(`${Forecast_BASE_URL}?lat=${mapCords.lat}&lon=${mapCords.lng}&units=metric&appid=${API_KEY}`)
        ])
        if(!curRes.ok || !forecastRes.ok) throw new Error('There was an error fetching weather data')
        const curData = await curRes.json()
        const forecastData = await forecastRes.json()
        setCurrentWeather(curData)
        const cityinfo = {
          id : curData.id,
          country_code : curData.sys.country,
          city : curData.name,
          lat : curData.coord.lat,
          time : new Date(curData.dt * 1000).toLocaleTimeString([],{hour : '2-digit',minute:'2-digit'}),
          lng : curData.coord.lon,
          date : new Date().toLocaleDateString(),
          temperature : curData.main.temp,
          weather : curData.weather[0].main
        }
        setCities((prevCities) => {
          const exists = prevCities.some((city) => city.id === cityinfo.id)
          const updatedcities = exists ? prevCities : [...prevCities,cityinfo]
          console.log(updatedcities)
          return updatedcities
        })
        setHistory((prev) => [...prev,cityinfo])
        setForecast(forecastData.list.slice(0,8).map((item) => ({
          time : new Date(item.dt * 1000).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),
          weather : item.weather[0].main,
          temp : item.main.temp
        })))
       
       
      }
      catch(error) {
       setIsError(true);
        console.error(error.message);
        
      }
      finally {
        setIsLoading(false)
      }
    }
    fetchWeatherData()
   },[mapCords])
   function handleDeleteCity(id) {
    setCities((prevCities) => {
      return prevCities.filter((city) => city.id !== id)
    })

   }
   function handleFavourites(city) {
    setFavourites((prevFavs) => {
      const exists = prevFavs.some((fav) => fav.id === city.id)
      if(!exists){
        return [...prevFavs,city]
      }
      return prevFavs
    })
   }
   function handleDeleteFav(id){
    setFavourites((prevFavs) => {
      return prevFavs.filter((fav) => fav.id !== id)
    } )
   }
   
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='history' 
        element={<History
        history ={history}
        onSetHistory = {setHistory}
        />}/>
        <Route path='favourites' element={<Favourites 
        favourites={favourites}
        onhandleDeleteFav = {handleDeleteFav}
        />} />
        <Route path='login' element={<Login/>}/>
        <Route path='app' element={<AppLayout 
        onSetCords ={setMapCords}
        mapCords={mapCords} 
        cities={cities}
        onhandledeleteCity = {handleDeleteCity}
        onhandleFavourites = {handleFavourites}
        />}>
        <Route index element={<Navigate replace to ='cities'/>}/>
        <Route path='cities' element={<Cities />}/>
        </Route>
      </Routes>
      </BrowserRouter>
      
     {/* <HomePage/> */}
    </div>
  )
}

export default App
