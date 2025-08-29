import React from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import {useTranslation} from 'react-i18next'

import {TipItemProps} from 'app/screen/tipsIncreasePoint/TipsIncreasePointScreen'
import IconFlash from 'assets/icon/IconFlash'
import IconInfinite from 'assets/icon/IconInfinite'
import IconVerified from 'assets/icon/IconVerified'

import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import {appSize} from '@smileTech/config/AppConstant'

const TipsIncreasePointItem = (props: TipItemProps) => {
  const {t} = useTranslation()
  return (
    <AppBlock style={styles.container} shadow radius={12} mb={12}>
      <TouchableOpacity style={styles.button} onPress={props.onPress ?? undefined}>
        {props.icon}

        <AppBlock flex ml={12}>
          <AppText weight={'500'} size={14} numberOfLines={1}>
            {props.description}
          </AppText>
          <AppText color={light.primary_1} size={10}>{`${props.point} ${t(
            LanguageType.point as never,
          )}`}</AppText>
        </AppBlock>

        {props.status === 0 && <IconFlash />}
        {props.status === 1 && <IconVerified />}
        {props.status === 2 && <IconInfinite />}
      </TouchableOpacity>
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    paddingVertical: appSize(12),
    paddingHorizontal: appSize(16),
    justifyContent: 'center',
  },
  container: {
    // flex: 1,
    backgroundColor: light.white,
  },
})

export default TipsIncreasePointItem
