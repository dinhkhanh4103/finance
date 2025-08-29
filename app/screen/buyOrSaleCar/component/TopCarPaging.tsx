import {StyleSheet} from 'react-native'
import React, {ReactElement} from 'react'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppInfinite from '@smileTech/elements/api/AppInfinite'
import light from '@smileTech/theme/light'
import ApiUrl from 'app/api/ApiUrl'
import {dataProduct, RespProduct} from 'app/api/product/product.type'
import ItemCar from 'app/component/itemAnimation/ItemCar'
import ListHeaderHome from 'app/screen/homeScreen/component/ListHeaderHome'
import {MotiView} from 'moti'
import Shimmer from 'react-native-shimmer-kit'
import {get} from '@smileTech/api/AppNetworking'
import {filterObject} from '@smileTech/utils/DataUtils'
import {TypeParamsCar} from 'app/api/auth/auth.type'
type Props = {
  params?: TypeParamsCar
  ListHeaderComponent?: ReactElement
}
const TopCarPaging = ({params, ListHeaderComponent}: Props) => {
  const renderItem = ({item, index}: {item: dataProduct; index: number}) => (
    // <ItemAnimationSmall index={index} viewableItems={viewableItems}>
    <MotiView
      from={{opacity: 0, translateY: 30}}
      animate={{opacity: 1, translateY: 0}}
      transition={{delay: 260 + index * 100}}>
      <ItemCar item={item} />
    </MotiView>
    // </ItemAnimationSmall>
  )
  const listFooterComponent = (
    <MotiView
      from={{opacity: 0, translateY: 30}}
      animate={{opacity: 1, translateY: 0}}
      transition={{delay: 260}}>
      <AppBlock style={styles.itemStyle} height={111} width={404}>
        <Shimmer height={appSize(95)} width={appSize(119)} borderRadius={appSize(8)} />
        <AppBlock ml={12} middle>
          <Shimmer height={appSize(18)} width={appSize(250)} borderRadius={appSize(8)} />
          <AppBlock row mt={10} space="between">
            <Shimmer height={appSize(15)} width={appSize(100)} borderRadius={appSize(8)} />
            <Shimmer height={appSize(15)} width={appSize(100)} borderRadius={appSize(8)} />
          </AppBlock>
          <AppBlock row mb={10} mt={2} space="between">
            <Shimmer height={appSize(15)} width={appSize(100)} borderRadius={appSize(8)} />
            <Shimmer height={appSize(15)} width={appSize(100)} borderRadius={appSize(8)} />
          </AppBlock>
          <Shimmer height={appSize(18)} width={appSize(250)} borderRadius={appSize(8)} />
        </AppBlock>
      </AppBlock>
    </MotiView>
  )
  return (
    <AppInfinite
      listFooterComponent={listFooterComponent}
      renderItem={renderItem}
      ListHeaderComponent={ListHeaderComponent ?? <ListHeaderHome />}
      queryKey={['product', params]}
      fetchFunction={({pageParam = 1}): Promise<RespProduct> =>
        get({
          url: `${ApiUrl.host}/product/get_product/all_paging?page_size=${AppConstant.LIST_SIZE}&page_index=${pageParam}`,
          params: filterObject(params),
        })
      }
    />
  )
}

export default TopCarPaging

const styles = StyleSheet.create({
  itemStyle: {
    backgroundColor: light.white,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    borderRadius: appSize(12),
    borderWidth: appSize(1),
    borderColor: light.black6,
    paddingHorizontal: appSize(8),
    alignSelf: 'center',
    marginTop: appSize(12),
  },
})
