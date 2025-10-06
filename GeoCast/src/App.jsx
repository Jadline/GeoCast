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
        console.log(curData)
        console.log(forecastData)
      }
      catch(error) {
        if(error){
          setIsError(true)
          console.log(error.message)
        }
        
      }
      finally {
        setIsLoading(false)
      }
    }
    fetchWeatherData()
   },[mapCords])
   
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='history' element={<History/>}/>
        <Route path='favourites' element={<Favourites/>} />
        <Route path='login' element={<Login/>}/>
        <Route path='app' element={<AppLayout onSetCords ={setMapCords}/>}>
        <Route index element={<Navigate replace to ='cities'/>}/>
        <Route path='cities' element={<Cities mapCords={mapCords}/>}/>
        </Route>
      </Routes>
      </BrowserRouter>
      
     {/* <HomePage/> */}
    </div>
  )
}

export default App
