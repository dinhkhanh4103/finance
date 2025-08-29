import {StyleSheet, TouchableOpacity} from 'react-native'
import React, {useState} from 'react'
import AppText from '@smileTech/elements/AppText'
import {appSize} from '@smileTech/config/AppConstant'
import light from '@smileTech/theme/light'
import AppImage from '@smileTech/elements/AppImage'
import DataUtils from '@smileTech/utils/DataUtils'
import AppBlock from '@smileTech/elements/AppBlock'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import {t} from 'i18next'
import {LanguageType} from '@smileTech/languages/locales/type'

const ItemLoanInvestHome = ({item}: {item: any}) => {
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const [isDisable, setIsDisable] = useState(false)
  return (
    <TouchableOpacity style={styles.wrapItem} onPress={() => navigate('DetailLoanInvestScreen')}>
      <AppImage
        source={DataUtils.getImageUrl(item?.image_url)}
        style={{borderRadius: appSize(10), height: appSize(140), width: appSize(150)}}
      />
      <AppBlock ml={10} flex>
        <AppText bold size={14}>
          {t(LanguageType.GetInvestment)}
        </AppText>
        <AppText mv={6}>{t(LanguageType.DatePosted)}: 24/05/2024</AppText>
        <AppText>
          {t(LanguageType.Value)}: {t(LanguageType.Negotiable)}
        </AppText>
        <AppBlock row space="between" center>
          <AppText mt={6}>
            {t(LanguageType.Limit)}: {t(LanguageType.Negotiable)}
          </AppText>
          {/* <AppButton
            disabled={isDisable}
            primary
            radius={8}
            height={35}
            width={80}
            mt={6}
            onPress={() => {
              showFlashMessageSuccess(t(LanguageType.sentSuccess))
              setIsDisable(true)
            }}>
            <AppText color="white">{t(LanguageType.requestSupport_2)}</AppText>
          </AppButton> */}
        </AppBlock>
        <AppText mt={6}>{t(LanguageType.AttractiveOffers)}</AppText>
      </AppBlock>
    </TouchableOpacity>
  )
}
export default ItemLoanInvestHome

const styles = StyleSheet.create({
  wrapItem: {
    borderWidth: 1,
    borderColor: light.inputBorder,
    padding: appSize(6),
    borderRadius: appSize(10),
    marginTop: appSize(12),
    flexDirection: 'row',
  },
})
