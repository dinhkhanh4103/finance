import React, {ReactNode, useEffect, useRef, useState} from 'react'
import {FlatList, ActivityIndicator, TouchableOpacity, ViewStyle} from 'react-native'
import AppBlock, {keyExtractor} from '../AppBlock'
import {QueryKey, useInfiniteQuery} from '@tanstack/react-query'
import {appSize} from '@smileTech/config/AppConstant'
import EmptyData from 'app/component/animation/EmptyData'
import ErrorAnimation from 'app/component/animation/ErrorAnimation'
import DataUtils from '@smileTech/utils/DataUtils'
import HandleLoading from 'app/component/modal/HandleLoading'

type InfiniteScrollListProps = {
  queryKey: QueryKey
  fetchFunction: any
  renderItem: ({item, index}: {item: any; index: number}) => React.ReactElement
  onEndReachedThreshold?: number
  listEmptyComponent?: ReactNode | null
  listFooterComponent?: ReactNode | null
  numColumns?: number
  contentContainerStyle?: ViewStyle
  ListHeaderComponent?: ReactNode
  onViewableItemsChanged?: (a: any) => void
  backData?: React.MutableRefObject<any>
}

const AppInfinite = ({
  queryKey,
  fetchFunction,
  renderItem,
  onEndReachedThreshold = 0.2,
  listEmptyComponent = null,
  listFooterComponent = null,
  numColumns = 1,
  contentContainerStyle = {},
  ListHeaderComponent: listHeaderComponent,
  onViewableItemsChanged,
  backData,
}: InfiniteScrollListProps) => {
  const previousQueryKeyRef = useRef(queryKey) // Sử dụng useRef để lưu trữ query key trước đó

  const {
    data,
    fetchNextPage,
    isFetching,
    hasNextPage,
    isFetchingNextPage,
    status,
    isLoading,
    refetch,
    isError,
  } = useInfiniteQuery<any>({
    queryKey: [queryKey],
    queryFn: fetchFunction,
    getNextPageParam: (lastPage: any) => {
      if (queryKey !== previousQueryKeyRef.current) {
        // Reset trang về 1 nếu query key thay đổi
        previousQueryKeyRef.current = queryKey
        return 1
      }
      // return lastPage.data.current_page + 1
      // Xác định trang tiếp theo dựa trên dữ liệu của trang cuối cùng
      const currentPage = lastPage?.data?.current_page
      const totalPages = lastPage?.data?.total_pages

      // Kiểm tra nếu trang hiện tại đã đạt đến trang cuối cùng
      if (currentPage >= totalPages) {
        return undefined // Không còn trang tiếp theo
      }

      // Nếu chưa đạt đến trang cuối cùng, trả về trang tiếp theo
      return currentPage + 1
    },
  })
  const dataReal =
    data?.pages
      ?.map(page => page?.data?.data)
      .filter(Boolean)
      .flat() || []
  const apiError = status === 'error' || (data && data.pages && data.pages[0] && data.pages[0].status !== 200)
  const handleEndReached = () => {
    if (!isFetching && hasNextPage) {
      fetchNextPage()
    }
  }
  //  cái này dùng để dẩy data lại cho màn hình trước đó
  useEffect(() => {
    if (backData && dataReal) {
      const filteredData = dataReal.filter(img => !DataUtils.checkMp4(img.image_url))
      backData.current = filteredData.map(img => DataUtils.getImageUrl(img.image_url))
    }
  }, [dataReal])
  if (!dataReal || dataReal.length === 0) {
    if (apiError) {
      return (
        <AppBlock flex>
          <TouchableOpacity onPress={() => refetch()}>
            <ErrorAnimation />
          </TouchableOpacity>
        </AppBlock>
      )
    }
    if (isLoading) {
      return (
        <AppBlock>
          {listHeaderComponent}
          {listFooterComponent}
        </AppBlock>
      )
      // return <ActivityIndicator />
    }
  }

  return (
    <AppBlock flex>
      <FlatList
        // data={data?.pages?.flatMap(age => page.data.data) || []}
        data={dataReal}
        renderItem={renderItem}
        onRefresh={refetch}
        refreshing={isLoading}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => listHeaderComponent}
        onEndReached={handleEndReached}
        onViewableItemsChanged={onViewableItemsChanged}
        onEndReachedThreshold={onEndReachedThreshold}
        ListEmptyComponent={() => listEmptyComponent ?? <EmptyData />}
        ListFooterComponent={() => (isFetchingNextPage ? listFooterComponent : null)}
        numColumns={numColumns}
        contentContainerStyle={[{flexGrow: 1, paddingBottom: appSize(250)}, contentContainerStyle]}
        keyExtractor={keyExtractor}
      />
      <HandleLoading isVisible={isLoading} />
    </AppBlock>
  )
}

export default AppInfinite
