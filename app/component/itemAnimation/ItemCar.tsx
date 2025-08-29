import {StyleProp, StyleSheet, TouchableOpacity, ViewStyle} from 'react-native'
import React from 'react'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppButton from '@smileTech/elements/AppButton'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import CurrencyFormatter from '@smileTech/utils/CurrencyFormatter'
import {ParamsRootNav} from 'app/navigation/params'
import IconCare from 'assets/icon/IconCare'
import {dataProduct} from 'app/api/product/product.type'
import DataUtils from '@smileTech/utils/DataUtils'
import {useTranslation} from 'react-i18next'
import {enumTypeTopCar} from 'app/type'
type Props = {
  Favorite?: boolean
  style?: StyleProp<ViewStyle>
  item: dataProduct
}
const ItemCar = ({Favorite, style, item}: Props) => {
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const {t} = useTranslation()
  const onDetail = () => navigate('DetailCarScreen', {id: item.idReal ?? item.id})
  const getTypeCare = (i: number) => {
    switch (i) {
      case 1:
        return t(LanguageType.AutomaticNumber)

      default:
        return t(LanguageType.FloorNumber)
    }
  }
  return (
    <AppButton
      mt={12}
      default
      width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
      onPress={onDetail}
      height={111}
      style={[styles.itemStyle, style]}>
      <AppBlock>
        {Favorite ? (
          <TouchableOpacity style={styles.iconCare}>
            <IconCare fill={light.danger} />
          </TouchableOpacity>
        ) : null}
        <AppImage source={DataUtils.getImageUrl(item?.image_url)} width={119} height={95} radius={8} />
      </AppBlock>
      <AppBlock ml={12} width={255}>
        <AppText weight="500" mb={8}>
          {item?.name}
        </AppText>
        <AppBlock row center space="between">
          <AppBlock>
            <AppText size={10} color={light.textSignUp1}>
              {t(LanguageType.yearOfProduction)} {item?.product_detail?.year_manufacture}
            </AppText>
            <AppText size={10} color={light.textSignUp1}>
              {t(LanguageType.area)} {item?.product_detail?.location?.name_province}
            </AppText>
          </AppBlock>
          <AppBlock>
            <AppText size={10} color={light.textSignUp1}>
              ODO: {item?.product_detail?.odo} Km
            </AppText>
            <AppText right size={10} color={light.textSignUp1}>
              {getTypeCare(item?.product_detail?.type_car)}
            </AppText>
          </AppBlock>
        </AppBlock>
        {/* <AppText mt={10} right size={16} weight="600" color={light.textSignUp}>
          {CurrencyFormatter(item?.price_product, ' VND')}
        </AppText> */}
        <AppBlock row right center mt={10}>
          <AppText right size={16} weight="600" color={light.textSignUp}>
            {CurrencyFormatter(item?.price_product, ' VND')}
          </AppText>
          {item.type === enumTypeTopCar.RENT ? (
            <AppText size={10} mt={5}>
              /ngày
            </AppText>
          ) : null}
        </AppBlock>
      </AppBlock>
    </AppButton>
  )
}

export default ItemCar

const styles = StyleSheet.create({
  iconCare: {
    position: 'absolute',
    zIndex: 1,
    elevation: 1,
    bottom: 0,
    right: 0,
  },
  itemStyle: {
    backgroundColor: light.white,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    borderRadius: appSize(12),
    borderWidth: appSize(1),
    borderColor: light.black6,
    paddingHorizontal: appSize(8),
  },
})
