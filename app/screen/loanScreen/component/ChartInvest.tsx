import {FlatList, StyleSheet, TouchableOpacity} from 'react-native'
import React from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import {LineChart} from 'react-native-gifted-charts'
import {appSize} from '@smileTech/config/AppConstant'
import AppText from '@smileTech/elements/AppText'
import ItemBrowse from './ItemBrowse'
import IconFilter from 'assets/icon/IconFilter'
import light from '@smileTech/theme/light'
import AppInputSearch from '@smileTech/elements/form/AppInputSearch'

const ChartInvest = () => {
  const data = [
    {value: 10, label: 'T1', dataPointText: '10tr'},
    {value: 32, label: 'T2', dataPointText: '32tr'},
    {value: 49, label: 'T3', dataPointText: '44tr'},
    {value: 18, label: 'T4', dataPointText: '23tr'},
    {value: 66, label: 'T5', dataPointText: '43tr'},
    {value: 35, label: 'T6', dataPointText: '45tr'},
    {value: 25, label: 'T7', dataPointText: '32tr'},
    {value: 18, label: 'T8', dataPointText: '13tr'},
    {value: 11, label: 'T9', dataPointText: '43tr'},
    {value: 82, label: 'T1', dataPointText: '56tr'},
    {value: 75, label: 'T11', dataPointText: '54tr'},
    {value: 150, label: 'T12', dataPointText: '92tr'},
  ]
  const renderItem = () => <ItemBrowse />
  return (
    <AppBlock flex background="white">
      <AppText size={16} weight="600" mb={10}>
        Thống kê lợi nhuận
      </AppText>
      <LineChart
        data={data}
        height={appSize(200)}
        showVerticalLines
        spacing={appSize(50)}
        initialSpacing={0}
        color1="skyblue"
        color2="orange"
        textColor1="green"
        dataPointsHeight={6}
        dataPointsWidth={6}
        dataPointsColor1="blue"
        dataPointsColor2="red"
        textShiftY={0}
        textShiftX={10}
        textFontSize={13}
        adjustToWidth
        isAnimated
        hideYAxisText
      />
      <AppBlock row space="between" mt={15}>
        <AppBlock style={styles.wrapButton} background="#4AB8D9">
          <AppText color="#fff" size={15}>
            Khả dụng: 139tr VND
          </AppText>
        </AppBlock>
        <AppBlock style={styles.wrapButton} background="#02CCCC">
          <AppText color="#fff" size={15}>
            Lợi nhuận: 90tr VND
          </AppText>
        </AppBlock>
      </AppBlock>
      {/* List browse */}
      <AppBlock flex>
        <AppBlock row center space="between">
          <AppText size={16} weight="600" mv={10}>
            Danh sách đầu tư
          </AppText>
          <AppBlock row center mv={15}>
            <TouchableOpacity>
              <IconFilter stroke={light.primary} />
            </TouchableOpacity>
            <AppInputSearch width={150} containerStyle={styles.wrapInput} />
          </AppBlock>
        </AppBlock>
        <FlatList
          contentContainerStyle={{paddingBottom: appSize(50)}}
          showsVerticalScrollIndicator={false}
          data={[1, 2, 3, 4]}
          renderItem={renderItem}
        />
      </AppBlock>
    </AppBlock>
  )
}

export default ChartInvest

const styles = StyleSheet.create({
  wrapButton: {
    padding: appSize(10),
    borderRadius: appSize(10),
  },
  wrapInput: {height: 30, marginLeft: appSize(10)},
})
