import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import { useMemo } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const markerIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})

function MapBounds({ locations }) {
  const map = useMap()
  const bounds = useMemo(() => {
    const markers = locations.map((item) => [item.latitude, item.longitude])
    return L.latLngBounds(markers)
  }, [locations])

  if (!locations.length) return null

  map.fitBounds(bounds, { padding: [48, 48] })
  return null
}

export default function MapView({ userLocation, schools = [] }) {
  const center = userLocation ?? { latitude: 12.9716, longitude: 77.5946 }
  const locations = [
    ...(userLocation ? [{
      id: 'user',
      name: 'You are here',
      latitude: userLocation.latitude,
      longitude: userLocation.longitude,
      isUser: true,
    }] : []),
    ...schools.map((school) => ({
      ...school,
      id: school.id ?? school.name,
    })),
  ]

  return (
    <div className="h-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70 shadow-soft">
      <MapContainer
        center={[center.latitude, center.longitude]}
        zoom={13}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapBounds locations={locations} />
        {locations.map((location) => (
          <Marker
            key={location.id}
            position={[location.latitude, location.longitude]}
            icon={markerIcon}
          >
            <Popup>
              <strong>{location.name}</strong>
              {location.isUser ? <p>Your location</p> : <p>{location.address || 'School location'}</p>}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
