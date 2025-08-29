import {StyleSheet, TouchableOpacity, ViewStyle} from 'react-native'
import React from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import {moneyFormat} from '@smileTech/helpers/numberHelper'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'
import {appSize} from '@smileTech/config/AppConstant'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import {t} from 'i18next'
import {LanguageType} from '@smileTech/languages/locales/type'

const ItemLoanRequestHome = ({
  item,
  type,
  styleContainer,
}: {
  item: any
  type?: number
  styleContainer?: ViewStyle
}) => {
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()

  return (
    <AppBlock>
      {(type === item?.type || type === 0) && (
        <TouchableOpacity
          style={[styleContainer, styles.wrapItem]}
          onPress={() => navigate('DetailLoanScreen', {id: item.id})}>
          <AppImage source={DataUtils.getImageUrl(item?.image_url)} style={styles.imageCover} />
          <AppBlock flex>
            <AppText mb={4}>#{item?.time}</AppText>
            <AppText size={14} bold>
              {item?.name}
            </AppText>
            <AppText mt={6}>
              {t(LanguageType.spLevel)}:{' '}
              <AppText bold color={light.primary} numberOfLines={1}>
                {moneyFormat(item?.loan_level)}
              </AppText>
            </AppText>
            <AppText mt={6}>
              {t(LanguageType.Limit)}:{' '}
              <AppText bold>
                {item?.level} {t(LanguageType.month)}
              </AppText>
            </AppText>
            <AppBlock row space="between" center>
              <AppText mt={6}>
                {t(LanguageType.area)}: <AppText bold>{item?.add}</AppText>
              </AppText>
              <TouchableOpacity
                style={styles.btnCheck}
                onPress={() => navigate('LoanProfileScreen', {id: 34})}>
                <AppText color="white">{t(LanguageType.Profile)}</AppText>
              </TouchableOpacity>
            </AppBlock>
          </AppBlock>
        </TouchableOpacity>
      )}
    </AppBlock>
  )
}
export default ItemLoanRequestHome

const styles = StyleSheet.create({
  wrapItem: {
    borderWidth: 1,
    borderColor: light.inputBorder,
    padding: appSize(6),
    borderRadius: appSize(10),
    marginTop: appSize(12),
    flexDirection: 'row',
  },
  imageCover: {
    height: appSize(120),
    width: appSize(150),
    borderRadius: appSize(10),
    marginRight: appSize(10),
  },
  btnCheck: {
    backgroundColor: light.primary,
    padding: appSize(5),
    alignItems: 'center',
    borderRadius: appSize(5),
    height: appSize(30),
    justifyContent: 'center',
    marginTop: appSize(6),
    paddingHorizontal: appSize(10),
  },
})
