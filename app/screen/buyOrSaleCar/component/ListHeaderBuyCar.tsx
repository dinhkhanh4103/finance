import {TouchableOpacity} from 'react-native'
import React from 'react'
import AppConstant from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import {useTranslation} from 'react-i18next'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import BannerComponent from './BannerComponent'
import SuggestCarComponent from './SuggestCarComponent'
import AppInputSearch from '@smileTech/elements/form/AppInputSearch'
type Props = {
  type?: number
}
const ListHeaderBuyCar = ({type}: Props) => {
  //   const {top} = useSafeAreaInsets()
  const {t} = useTranslation()

  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const onSeeMoreCar = () => {
    navigate('TopCarScreen', {type})
  }
  return (
    <AppBlock ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
      <TouchableOpacity onPress={onSeeMoreCar}>
        <AppInputSearch right stroke={light.primary} editable={false} />
      </TouchableOpacity>

      <BannerComponent />
      <AppText size={14} weight="600" mb={12}>
        {t(LanguageType.SuggestionsForYou)}
      </AppText>

      <SuggestCarComponent />

      <AppBlock row center space="between">
        <AppText size={14} weight="600" color={light.primary4}>
          {t(LanguageType.hotCar)}
        </AppText>
        <TouchableOpacity onPress={onSeeMoreCar}>
          <AppText primary weight="500">
            {t(LanguageType.seeMore)}
          </AppText>
        </TouchableOpacity>
      </AppBlock>
    </AppBlock>
  )
}

export default ListHeaderBuyCar
