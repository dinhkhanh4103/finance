import {ScrollView, StyleSheet, TouchableOpacity, ViewToken} from 'react-native'
import React, {ReactElement} from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import {ParamsProduct, dataProduct} from 'app/api/product/product.type'
import ListHeaderHome from 'app/screen/homeScreen/component/ListHeaderHome'
import {useGetAllProduct} from 'app/api/product/product'
import {useSharedValue} from 'react-native-reanimated'
import ErrorAnimation from 'app/component/animation/ErrorAnimation'
import Shimmer from 'react-native-shimmer-kit'
import {appSize} from '@smileTech/config/AppConstant'
import light from '@smileTech/theme/light'
import {useQueryClient} from '@tanstack/react-query'
import AppText from '@smileTech/elements/AppText'

type Props = {
  type?: number
  ListHeaderComponent?: ReactElement
  param?: ParamsProduct
}
const TopCarComponent = ({type, param, ListHeaderComponent}: Props) => {
  const queryClient = useQueryClient()
  const paramReal = param ?? {page_index: 1, page_size: 3, type: type}
  const viewableItems = useSharedValue<ViewToken[]>([])

  const {data, isLoading, isError, refetch} = useGetAllProduct(paramReal)
  const renderItem = ({item, index}: {item: dataProduct; index: number}) => (
    <AppBlock>
      <AppText>a</AppText>
    </AppBlock>
  )
  const onRefresh = () => {
    refetch()
    queryClient.refetchQueries({queryKey: ['useGetNearestBank-']})
  }
  if (!data?.data?.data && isError) {
    return (
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {ListHeaderComponent ?? <ListHeaderHome />}
        <TouchableOpacity onPress={onRefresh}>
          <ErrorAnimation containerStyle={styles.styleAnimation} />
        </TouchableOpacity>
      </ScrollView>
    )
  }
  if (!data?.data?.data && isLoading) {
    return (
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
    )
  }
  if (data?.data?.data) {
    return (
      <ScrollView>
        <ListHeaderHome />
      </ScrollView>
    )
  }
}

export default TopCarComponent

const styles = StyleSheet.create({
  styleAnimation: {
    flexGrow: 1,
    height: appSize(200),
    width: appSize(200),
    alignSelf: 'center',
  },
  container: {
    flexGrow: 1,
  },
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
