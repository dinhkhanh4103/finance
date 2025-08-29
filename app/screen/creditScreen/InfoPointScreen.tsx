import React, {useState} from 'react'
import {LayoutAnimation, ScrollView, StyleSheet, TouchableOpacity} from 'react-native'
import AppBlock from '@smileTech/elements/AppBlock'
import AppHeader from 'app/component/header/AppHeader'
import {useTranslation} from 'react-i18next'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import AppConstant from '@smileTech/config/AppConstant'
import AppText from '@smileTech/elements/AppText'
import IconArrowLinearUp from 'assets/icon/IconArrowLinearUp'

const InfoPointScreen = () => {
  const {t} = useTranslation()

  const [activeSection, setActiveSection] = useState(-1)

  const onPressTitle = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)

    setActiveSection(activeSection === index ? -1 : index)
  }

  const data = [
    {
      index: 0,
      title: 'Cách điểm tín dụng được tăng',
      content:
        'Điểm tín dụng tăng khi bạn:\n\u25CF Cung cấp đầy đủ và chính xác thông tin xác thực\n\u25CF Tiêu dùng hợp lý\n\u25CF Sử dụng đa dạng dịch vụ và tuân thủ đúng cam kết\n\u25CF Thanh toán đầy đủ và đúng hạn các khoản vay',
    },
    {
      index: 1,
      title: 'Cách điểm tín dụng bị giảm',
      content:
        'Điểm tín dụng giảm khi bạn:\n\u25CF Cung cấp sai thông tin xác thực\n\u25CF Tiêu dùng không hợp lý\n\u25CF Không thanh toán đầy đủ và đúng hạn các khoản vay',
    },
    {
      index: 2,
      title: 'Cách phục hồi điểm',
      content:
        'Để phục hồi điểm:\n\u25CF Cung cấp đầy đủ và chính xác thông tin xác thực\n\u25CF Tiêu dùng hợp lý\n\u25CF Sử dụng đa dạng dịch vụ và tuân thủ đúng cam kết\n\u25CF Thanh toán đầy đủ và đúng hạn các khoản vay',
    },
    {
      index: 3,
      title: 'Khiếu nại điểm',
      content:
        'Cách thức khiếu nại:\n\u25CF Liên hệ trực tiếp đến tổng đài\n\u25CF Vào phần hỗ trợ hoặc bấm vào icon Chat trên màn hình để khiếu nại',
    },
  ]

  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.InfoPoint as never) as string} />

      <ScrollView>
        <AppBlock ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
          {data.map(item => (
            <AccordionItem
              key={item.index}
              title={item.title}
              content={item.content}
              isActivated={item.index === activeSection}
              onPress={() => onPressTitle(item.index)}
            />
          ))}
        </AppBlock>
      </ScrollView>
    </AppBlock>
  )
}

const AccordionItem = ({
  title,
  content,
  isActivated,
  onPress,
}: {
  title: string
  content: string
  isActivated: boolean
  onPress: () => void
}) => (
  <AppBlock>
    <TouchableOpacity onPress={onPress}>
      <AppBlock row pv={16} space={'between'} center>
        <AppText size={16} weight={'600'}>
          {title}
        </AppText>

        <AppBlock style={[styles.icon, {transform: [{rotate: isActivated ? '0deg' : '180deg'}]}]}>
          <IconArrowLinearUp width={20} />
        </AppBlock>
      </AppBlock>
    </TouchableOpacity>

    {isActivated && (
      <AppText color={light.black_01} size={14} style={styles.content}>
        {content}
      </AppText>
    )}
  </AppBlock>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: light.white,
  },
  icon: {
    transform: [{rotate: '180deg'}],
  },
  content: {
    lineHeight: 40,
  },
})

export default InfoPointScreen
