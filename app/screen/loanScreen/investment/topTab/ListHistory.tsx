import {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import AppInputSearch from '@smileTech/elements/form/AppInputSearch'
import light from '@smileTech/theme/light'
import {DropDownItem} from 'app/type'
import IconArrowDown from 'assets/icon/IconArrowDown'
import React, {useState} from 'react'
import {FlatList, StyleSheet} from 'react-native'
import {Dropdown} from 'react-native-element-dropdown'

const DATA = [
  {id: 'LN1000', name: 'Item 1', date: '20/11/2023', money: 100, mode: 'Wire Transfer'},
  {id: 'LN1004', name: 'Item 2', date: '20/11/2023', money: 1000, mode: 'Wire Transfer'},
  {id: 'LN1002', name: 'Item 3', date: '20/11/2023', money: 4500, mode: 'Wire Transfer'},
  {id: 'LN1003', name: 'Item 1', date: '20/11/2023', money: 100, mode: 'Wire Transfer'},
  {id: 'LN1005', name: 'Item 2', date: '20/11/2023', money: 1000, mode: 'Wire Transfer'},
  {id: 'LN1006', name: 'Item 3', date: '20/11/2023', money: 4500, mode: 'Wire Transfer'},
  // Add more data items as needed
]
const addressStatusData: DropDownItem[] = [
  {
    label: 'A-Z',
    value: 'A-Z',
  },
  {
    label: 'Z-A',
    value: 'Z-A',
  },
]
const ListHistory = () => {
  const [isFocusSortStatus, setIsisFocusSortStatus] = useState(false)
  const [SortStatus, setSortStatus] = useState('')
  const renderItem = ({item}: any) => (
    <AppBlock border radius={10} mv={8}>
      <AppBlock row space="between" padding={12} style={{borderBottomColor: 'gray', borderBottomWidth: 1}}>
        <AppText>{item.name}</AppText>
        <AppText>Investor id: {item.id}</AppText>
      </AppBlock>
      <AppBlock row space="between" ph={12} pv={24}>
        <AppBlock>
          <AppText mb={2}>Date</AppText>
          <AppText>{item.date}</AppText>
        </AppBlock>
        <AppBlock>
          <AppText mb={2}>Invested Amount</AppText>
          <AppText>$ {item.money}</AppText>
        </AppBlock>
        <AppBlock>
          <AppText mb={2}>Payment Mode</AppText>
          <AppText>{item.mode}</AppText>
        </AppBlock>
      </AppBlock>
    </AppBlock>
  )
  const onFocusSortStatus = () => setIsisFocusSortStatus(prevState => !prevState)
  const onChangeSortStatus = (item: DropDownItem) => setSortStatus(item.value)
  return (
    <AppBlock flex background="white">
      <AppBlock row>
        <AppInputSearch containerStyle={{width: '70%', marginRight: 10}} />
        <AppBlock flex>
          <Dropdown
            onFocus={onFocusSortStatus}
            onBlur={onFocusSortStatus}
            data={addressStatusData}
            labelField="label"
            valueField="value"
            onChange={onChangeSortStatus}
            style={isFocusSortStatus ? styles.dropdownFocus : styles.dropdown}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            itemTextStyle={styles.itemTextStyle}
            value={SortStatus}
            renderRightIcon={() => (
              <IconArrowDown fill={isFocusSortStatus ? light.primary_3 : light.black_01} />
            )}
            placeholder={'Sort By'}
          />
        </AppBlock>
      </AppBlock>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={DATA}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </AppBlock>
  )
}

export default ListHistory
const styles = StyleSheet.create({
  dropdown: {
    height: appSize(48),
    backgroundColor: 'white',

    marginTop: appSize(8),
  },
  dropdownFocus: {
    height: appSize(48),

    backgroundColor: 'white',
    marginTop: appSize(8),
  },
  placeholderStyle: {
    fontSize: 14,
    color: '#A3A3A3',
  },
  selectedTextStyle: {
    fontSize: 13,
    color: 'rgba(0,0,0,0.8)',
  },
  itemTextStyle: {
    color: light.black_01,
  },
})
