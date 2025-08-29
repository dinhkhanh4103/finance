import React, {ReactNode} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useNavigation} from '@react-navigation/native'

import IconBack from 'assets/icon/IconBack'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import AppConstant from '@smileTech/config/AppConstant'

type AppHeaderProps = {
  title: string
  renderRight?: ReactNode
  onGoBack?: () => void
}

const AppHeader = ({title, renderRight, onGoBack}: AppHeaderProps) => {
  const {top} = useSafeAreaInsets()
  const navigation = useNavigation()

  const goBack = () => {
    navigation.goBack()
  }
  return (
    <AppBlock row pt={top + 10} pv={16} space={'between'} center pl={AppConstant.APP_ALIGNMENT_DEFAULT}>
      <TouchableOpacity onPress={onGoBack ?? goBack} style={styles.touchBack}>
        <IconBack width={24} />
        <AppBlock ml={12}>
          <AppText size={18} weight={'600'}>
            {title}
          </AppText>
        </AppBlock>
      </TouchableOpacity>

      {renderRight && renderRight}
    </AppBlock>
  )
}

export default AppHeader

const styles = StyleSheet.create({
  touchBack: {
    flexDirection: 'row',
    alignItems: 'center',
  },
})
