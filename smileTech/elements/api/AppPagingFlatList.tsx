import {FlatList, ListRenderItem, StyleSheet, TouchableOpacity, ViewStyle, StyleProp} from 'react-native'
import React, {Dispatch, SetStateAction, useEffect, useRef, useState} from 'react'
import AppBlock from '../AppBlock'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import ItemRefreshSmall from 'app/component/itemRefresh/ItemRefreshSmall'
import {keyExtractor} from '../screens/AppScreen.List'
import EmptyData from 'app/component/animation/EmptyData'
import LoadingAnimation from 'app/component/animation/LoadingAnimation'
import ErrorAnimation from 'app/component/animation/ErrorAnimation'
type props = {
  renderItem: ListRenderItem<any>
  funQuery: any
  onEndReachedThreshold?: number
  ListEmpty?: any
  ListFooter?: any
  ComponentLoading?: any
  ComponentError?: any
  page: number
  setPage: Dispatch<SetStateAction<number>>
  numColumns?: number
  listSize?: number
  contentContainerStyle?: StyleProp<ViewStyle>
}
const AppPagingFlatList = ({
  renderItem,
  funQuery,
  onEndReachedThreshold,
  ListEmpty,
  ListFooter,
  ComponentLoading,
  ComponentError,
  page,
  setPage,
  numColumns,
  listSize,
  contentContainerStyle,
}: props) => {
  const noLoadMore = useRef(false)
  const dataPrev = useRef<any[]>([])
  //   const [page, setPage] = useState(1)
  const [listData, setListData] = useState<any[]>([])
  const limitItem = listSize || AppConstant.LIST_SIZE
  const {data, isError, isSuccess, isLoading, isFetchedAfterMount, isRefetching, refetch} = funQuery
  const onRefresh = () => {
    // setListData([])
    page === 1 ? refetch() : setPage(1)
  }

  const onEndReached = () => {
    if (!noLoadMore.current && !isLoading) {
      setPage(prev => prev + 1)
    }
  }
  const EmptyFlatList = ListEmpty || <EmptyData />
  const ListFooterFlatList = ListFooter || <ItemRefreshSmall />
  const ListFooterComponent = noLoadMore.current && !isLoading ? null : ListFooterFlatList
  const ListEmptyComponent = isFetchedAfterMount ? EmptyFlatList : null

  useEffect(() => {
    if (isSuccess && data && data?.data && data?.data?.data) {
      if (page === 1) {
        dataPrev.current = data.data.data
      } else {
        dataPrev.current = [...dataPrev.current, ...data.data.data]
      }
      noLoadMore.current = data?.data?.data?.length < limitItem

      setListData(dataPrev.current)
    }
    if (isError) {
      noLoadMore.current = true
    }
  }, [isError, data, isSuccess, page, isRefetching])

  if (!listData.length) {
    if (isLoading) {
      return (
        <AppBlock flex center middle>
          {ComponentLoading || <LoadingAnimation />}
        </AppBlock>
      )
    } else if (isError) {
      return <TouchableOpacity onPress={onRefresh}>{ComponentError || <ErrorAnimation />}</TouchableOpacity>
    }
  }
  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      onRefresh={onRefresh}
      refreshing={isLoading && isRefetching}
      numColumns={numColumns || 1}
      keyExtractor={keyExtractor}
      data={listData}
      renderItem={renderItem}
      contentContainerStyle={contentContainerStyle || styles.contentStyle}
      ListEmptyComponent={ListEmptyComponent}
      onEndReached={onEndReached}
      onEndReachedThreshold={onEndReachedThreshold || 0.3}
      ListFooterComponent={ListFooterComponent}
    />
  )
}

export default AppPagingFlatList

const styles = StyleSheet.create({
  contentStyle: {
    flexGrow: 1,
    paddingBottom: appSize(100),
  },
})
