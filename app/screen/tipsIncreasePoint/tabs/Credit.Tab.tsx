import React, {useState} from 'react'
import {ScrollView, StyleSheet} from 'react-native'
import {useTranslation} from 'react-i18next'

import TipsIncreasePointItem from 'app/screen/tipsIncreasePoint/components/TipsIncreasePoint.Item'
import IconIdCard from 'assets/icon/IconIdCard'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import {LanguageType} from '@smileTech/languages/locales/type'
import AppBlock from '@smileTech/elements/AppBlock'
import ModalLoanForm from 'app/component/modal/ModalLoanForm'

const CreditTab = () => {
  const {t} = useTranslation()
  const [showLoanModal, setShowLoanModal] = useState(false)
  const toggleLoanModal = () => setShowLoanModal(prevState => !prevState)

  // return <FlatList data={data} renderItem={renderItem} contentContainerStyle={styles.container} />
  return (
    <AppBlock flex>
      <ScrollView contentContainerStyle={styles.scroll}>
        <TipsIncreasePointItem
          onPress={toggleLoanModal}
          icon={<IconIdCard width={32} />}
          description={t(LanguageType.borrowCapital)}
          point={25}
          status={2}
        />
      </ScrollView>
      <ModalLoanForm isVisible={showLoanModal} onClose={toggleLoanModal} />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    paddingHorizontal: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
    paddingTop: appSize(10),
  },
})

export default CreditTab
