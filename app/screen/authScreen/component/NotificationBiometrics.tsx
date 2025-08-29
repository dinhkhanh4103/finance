import React, {useState} from 'react'
import DataLocal from '@smileTech/data/DataLocal'
import ModalBiometry from 'app/component/modal/ModalBiometry'
import ReactNativeBiometrics from 'react-native-biometrics'

const NotificationBiometrics = () => {
  const isShow = !DataLocal.isBiometrics && Object.keys(DataLocal.auth.params || {}).length !== 0

  const rnBiometrics = new ReactNativeBiometrics({allowDeviceCredentials: false})

  const [isVisible, setIsVisible] = useState(isShow)

  const onHandleSaveAuth = () => {
    onToggleBiometry()
    rnBiometrics
      .simplePrompt({promptMessage: 'Confirm fingerprint'})
      .then(resultObject => {
        const {success} = resultObject
        if (success) {
          DataLocal.saveBiometrics(true)
        } else {
          // console.log('user cancelled biometric prompt')
        }
      })
      .catch(() => {
        // console.log('biometrics failed')
      })
  }
  const onToggleBiometry = () => {
    setIsVisible(!isVisible)
  }

  return <ModalBiometry isVisible={isVisible} onClose={onToggleBiometry} onHandle={onHandleSaveAuth} />
}

export default NotificationBiometrics
