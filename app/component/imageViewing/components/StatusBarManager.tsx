import {useEffect} from 'react'
import {Platform, ModalProps, StatusBar} from 'react-native'

const StatusBarManager = ({presentationStyle}: {presentationStyle?: ModalProps['presentationStyle']}) => {
  const ignoreCase = Platform.OS === 'ios' || presentationStyle !== 'overFullScreen'

  // Can't get an actual state of app status bar with default RN.
  // Going to rely on "presentationStyle === overFullScreen" prop and guess application status bar state to be visible in this case.
  if (!ignoreCase) {
    StatusBar.setHidden(true)
  }

  useEffect(
    () => () => {
      if (!ignoreCase) {
        StatusBar.setHidden(false)
      }
    },
    [ignoreCase],
  )

  return null
}

export default StatusBarManager
