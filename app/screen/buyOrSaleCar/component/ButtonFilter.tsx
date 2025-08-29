import {TouchableOpacity} from 'react-native'
import React, {useState} from 'react'
import ModalFilterCar from 'app/component/modal/ModalFilterCar'
import ModalShowMoreFirm from 'app/component/modal/ModalShowMoreFirm'
import ModalShowMoreCity from 'app/component/modal/ModalShowMoreCity'
import IconFilter from 'assets/icon/IconFilter'
import light from '@smileTech/theme/light'
import {TypeParamsCar} from 'app/api/auth/auth.type'
type Props = {
  setParamsPrev: React.Dispatch<React.SetStateAction<TypeParamsCar>>
  paramsPrev?: TypeParamsCar
}
const ButtonFilter = ({setParamsPrev, paramsPrev}: Props) => {
  const [isVisible, setIsVisible] = useState(false)
  const [isVisibleModalFirm, setIsVisibleModalFirm] = useState(false)
  const [isVisibleModalCity, setIsVisibleModalCity] = useState(false)
  // const paramsCar = useRef<TypeParamsCar>({})
  const onToggleFilter = () => {
    setIsVisible(!isVisible)
  }
  const onOpenFirm = () => {
    onToggleFilter()
    setTimeout(() => {
      setIsVisibleModalFirm(!isVisibleModalFirm)
    }, 500)
  }
  const onCloseFirm = () => {
    // setIsVisible(false)
    setIsVisibleModalFirm(!isVisibleModalFirm)
    setTimeout(() => {
      onToggleFilter()
    }, 500)
  }
  const onOpenCity = () => {
    onToggleFilter()
    setTimeout(() => {
      setIsVisibleModalCity(!isVisibleModalCity)
    }, 500)
  }
  const onCloseCity = () => {
    // setIsVisible(false)
    setIsVisibleModalCity(!isVisibleModalCity)
    setTimeout(() => {
      onToggleFilter()
    }, 500)
  }

  return (
    <TouchableOpacity onPress={onToggleFilter}>
      <IconFilter stroke={light.primary} />
      <ModalFilterCar
        isVisible={isVisible}
        onClose={onToggleFilter}
        onOpenFirm={onOpenFirm}
        onOpenCity={onOpenCity}
        setParamsPrev={setParamsPrev}
        paramsPrev={paramsPrev}
      />
      {isVisibleModalFirm && (
        <ModalShowMoreFirm
          isVisible={isVisibleModalFirm}
          onClose={onCloseFirm}
          setParamsPrev={setParamsPrev}
        />
      )}
      {isVisibleModalCity && (
        <ModalShowMoreCity
          setParamsPrev={setParamsPrev}
          isVisible={isVisibleModalCity}
          onClose={onCloseCity}
        />
      )}
    </TouchableOpacity>
  )
}

export default ButtonFilter
