import React from 'react'
import {FlatList, StyleSheet, TouchableOpacity} from 'react-native'

import IconPointDown from 'assets/icon/IconPointDown'
import IconPointUp from 'assets/icon/IconPointUp'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'
import {DatumPoint} from 'app/api/pointCredit/pointCredit.type'
import moment from 'moment'
import {useGetHistoryPoint} from 'app/api/pointCredit/pointCredit'
import EmptyData from 'app/component/animation/EmptyData'
import ErrorAnimation from 'app/component/animation/ErrorAnimation'

const HistoryPointTab = () => {
  const {data, isError, refetch} = useGetHistoryPoint()
  const renderItem = ({item}: {item: DatumPoint}) => {
    const getIcon = () => {
      switch (DataUtils.xoaDau(item.pointChangeType.toLowerCase())) {
        case 'tang diem':
          return <IconPointUp width={42} />
        default:
          return <IconPointDown width={42} />
      }
    }
    return (
      <AppBlock style={styles.item} pv={12} row bottom>
        {getIcon()}
        <AppBlock flex ml={12}>
          <AppText size={16} weight={'500'}>
            {item.pointChangeType}
          </AppText>
          <AppText color={light.black_04} mt={8}>
            {moment(item.date).format('DD/MM/YYYY')}
          </AppText>
        </AppBlock>

        <AppText color={light.primary_1} size={18} weight={'600'}>
          {item.point_change}
        </AppText>
      </AppBlock>
    )
  }
  if (!data?.data) {
    if (isError) {
      return (
        <TouchableOpacity onPress={() => refetch()}>
          <ErrorAnimation />
        </TouchableOpacity>
      )
    }
  }
  return (
    <FlatList
      data={data?.data}
      renderItem={renderItem}
      contentContainerStyle={styles.list}
      ListEmptyComponent={<EmptyData />}
    />
  )
  // todo: làm lại cái này, đổi api, sửa lại renderItem
  // return (
  //   <AppInfinite
  //     renderItem={renderItem}
  //     queryKey={['historyPoint']}
  //     contentContainerStyle={styles.list}
  //     fetchFunction={({pageParam = 1}): Promise<RespHistoryPoint> =>
  //       get({
  //         url: `${ApiUrl.host}/point?page_size=${AppConstant.LIST_SIZE}&page_index=${pageParam}`,
  //       })
  //     }
  //   />
  // )
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
    flexGrow: 1,
  },
  item: {
    borderBottomWidth: 1,
    borderColor: light.black_06,
    alignItems: 'flex-end',
  },
})

export default HistoryPointTab
