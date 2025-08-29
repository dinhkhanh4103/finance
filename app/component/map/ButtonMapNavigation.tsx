import IconGPS2 from 'assets/icon/IconGPS2'
import React from 'react'
import {Linking, TouchableOpacity} from 'react-native'

const ButtonMapNavigation = ({longitude, latitude}: {longitude: number; latitude: number}) => {
  const openGoogleMapsDirections = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`

    Linking.openURL(url)
      .then(data => {
        console.log('Opened Google Maps with result: ', data)
      })
      .catch(error => {
        console.error('Error opening Google Maps: ', error)
      })
  }

  return (
    <TouchableOpacity onPress={openGoogleMapsDirections}>
      <IconGPS2 />
    </TouchableOpacity>
  )
}

export default ButtonMapNavigation
