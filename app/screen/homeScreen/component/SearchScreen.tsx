import {StyleSheet, TouchableOpacity} from 'react-native'
import React, {useState} from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import light from '@smileTech/theme/light'
import AppInputSearch from '@smileTech/elements/form/AppInputSearch'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppText from '@smileTech/elements/AppText'
import {useTranslation} from 'react-i18next'
import {LanguageType} from '@smileTech/languages/locales/type'
import {StackScreenProps} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import {developing} from 'app/component/alert/alertDeveloping'
import IconBuyCar from 'assets/icon/IconBuyCar'
import IconCommunity from 'assets/icon/IconCommunity'
import IconPay from 'assets/icon/IconPay'
import IconVayVon from 'assets/icon/IconVayVon'

const SearchScreen = ({navigation}: StackScreenProps<ParamsRootNav, 'SearchScreen'>) => {
  const {top} = useSafeAreaInsets()
  const {t} = useTranslation()

  const [value, setValue] = useState<string | null>('')
  const onBack = () => navigation.goBack()
  const dataButton = [
    {
      id: 1,
      text: t(LanguageType.borrowCapital),
      icon: <IconVayVon />,
      onPress: developing,
    },
    {
      id: 2,
      text: t(LanguageType.buySellCar),
      icon: <IconBuyCar />,
      onPress: developing,
    },
    {
      id: 3,
      text: t(LanguageType.pay),
      icon: <IconPay />,
      onPress: developing,
    },
    {
      id: 4,
      text: t(LanguageType.community),
      icon: <IconCommunity />,
      onPress: developing,
    },
  ]
  return (
    <AppBlock flex pt={top + 16} background={light.white} ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
      <AppBlock row center space="between">
        <AppInputSearch value={value} onChangeText={setValue} width={341} />
        <TouchableOpacity onPress={onBack}>
          <AppText primary size={14} weight="500">
            {t(LanguageType.close)}
          </AppText>
        </TouchableOpacity>
      </AppBlock>
      <AppText size={10} color={light.primary3} mt={16} mb={12}>
        {t(LanguageType.fastAccess)}
      </AppText>
      {dataButton.map(item => (
        <TouchableOpacity onPress={item.onPress} key={item.id} style={styles.buttonSmall}>
          {item.icon}
          <AppText ml={8} size={10} color={light.primary4}>
            {item.text}
          </AppText>
        </TouchableOpacity>
      ))}
      <AppText size={10} weight="600">
        {t(LanguageType.questions)}
      </AppText>
    </AppBlock>
  )
}

export default SearchScreen

const styles = StyleSheet.create({
  buttonSmall: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: appSize(12),
  },
})
