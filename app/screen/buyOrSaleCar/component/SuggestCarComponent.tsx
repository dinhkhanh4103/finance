import {FlatList, StyleSheet} from 'react-native'
import React from 'react'
import AppBlock, {keyExtractor} from '@smileTech/elements/AppBlock'
import {useGetAllProduct} from 'app/api/product/product'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppButton from '@smileTech/elements/AppButton'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'
import {ParamsRootNav} from 'app/navigation/params'
import {MotiView} from 'moti'
import {dataProduct} from 'app/api/product/product.type'
import {enumTypeTopCar} from 'app/type'

const SuggestCarComponent = () => {
  const {data} = useGetAllProduct({page_index: 1, page_size: 5, total_like: 'giam_dan'})
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const renderItemMember = ({item, index}: {item: dataProduct; index: number}) => {
    const onDetail = () => navigate('DetailCarScreen', {id: item.id})

    return (
      <MotiView
        from={{opacity: 0, translateX: 0}}
        animate={{opacity: 1, translateX: 0}}
        transition={{delay: 150 + index * 50}}>
        <AppButton
          width={124}
          mr={12}
          height={165}
          onPress={onDetail}
          mb={16}
          style={{
            borderRadius: appSize(12),
            padding: appSize(8),
            borderWidth: appSize(1),
            borderColor: light.black_06,
          }}>
          <AppImage width={108} height={64} radius={8} source={DataUtils.getImageUrl(item.image_url)} />
          <AppBlock height={AppConstant.IS_IOS ? 40 : 44} middle>
            <AppText numberOfLines={2} center black maxWidth={108} size={10} weight="600">
              {item.name}
            </AppText>
          </AppBlock>
          <AppBlock row left width={108}>
            <AppText size={9} color={light.black_04} mb={8}>
              {item.product_detail.year_manufacture}
            </AppText>
          </AppBlock>
          <AppBlock row right width={108} mt={8}>
            <AppText color={light.primary_3} weight="600">
              {DataUtils.formatMoney(item.price_product)}
            </AppText>
            {item.type === enumTypeTopCar.RENT ? (
              <AppText size={10} mt={5}>
                /ngày
              </AppText>
            ) : null}
          </AppBlock>
        </AppButton>
      </MotiView>
    )
  }
  return (
    <FlatList
      contentContainerStyle={styles.flatListMember}
      horizontal
      showsHorizontalScrollIndicator={false}
      data={data?.data?.data}
      keyExtractor={keyExtractor}
      renderItem={renderItemMember}
    />
  )
}

export default SuggestCarComponent

const styles = StyleSheet.create({
  flatListMember: {
    flexGrow: 1,
  },
})
