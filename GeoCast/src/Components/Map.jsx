import { useState } from 'react'
import styles from './Map.module.css'
import {MapContainer,TileLayer,Popup,Marker, useMapEvents} from 'react-leaflet'
function Map({onSetCords}) {
  const[position,setPosition] = useState([ -1.2921, 36.8219 ])
    return (
        <div className={styles.mapContainer}>
           <MapContainer center={position} 
           zoom={13}
            scrollWheelZoom={false}
           className={styles.map}
           >
    <TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
    />
    <Marker position={position}>
      <Popup>
        A pretty CSS3 popup. <br /> Easily customizable.
      </Popup>
    </Marker>
    <DetectClick onSetCords={onSetCords}/>
  </MapContainer>

        </div>
    )
  function DetectClick({onSetCords}){
    useMapEvents({
     click : (e) => {
      const coords = {lat : e.latlng.lat,lng : e.latlng.lng}
      onSetCords(coords)
      setPosition([coords.lat,coords.lng])
      console.log(coords)
     }
    })
    return null
  }
  
}
export default Map