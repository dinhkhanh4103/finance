import React from 'react'
import {Alert, ScrollView, StyleSheet} from 'react-native'
import {useTranslation} from 'react-i18next'

import TipsIncreasePointItem from 'app/screen/tipsIncreasePoint/components/TipsIncreasePoint.Item'
import IconConfirmUser from 'assets/icon/IconConfirmUser'
import IconIdCard from 'assets/icon/IconIdCard'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import {LanguageType} from '@smileTech/languages/locales/type'
import AppBlock from '@smileTech/elements/AppBlock'
import {useSelector} from 'react-redux'
import {RootState} from 'app/redux/store'
import {enumIs_authenticated} from 'app/type'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import IconCommunity from 'assets/icon/IconCommunity'

const VerifyTab = () => {
  const {t} = useTranslation()
  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const onGoToVerify = () => {
    if (userInfo.is_authenticated === enumIs_authenticated.UNVALIDATE) {
      navigate('VerifyInfoScreen')
    } else {
      Alert.alert('Bạn đã xác thực tài khoản')
    }
  }

  const onGoToBuy = () => {
    navigate('AboutAppScreen')
  }
  // return <FlatList data={data} renderItem={renderItem} contentContainerStyle={styles.container} />
  return (
    <AppBlock flex>
      <ScrollView contentContainerStyle={styles.scroll}>
        <TipsIncreasePointItem
          onPress={onGoToVerify}
          icon={<IconIdCard width={32} />}
          description={t(LanguageType.CCCDAuth)}
          point={50}
          status={userInfo.is_authenticated === enumIs_authenticated.UNVALIDATE ? 0 : 1}
        />
        <TipsIncreasePointItem
          icon={<IconConfirmUser width={32} />}
          description={t(LanguageType.register)}
          point={25}
          status={1}
        />
        {userInfo.referral_code_usage_count < 4 ? (
          <TipsIncreasePointItem
            onPress={onGoToBuy}
            icon={<IconCommunity width={32} />}
            description={t(LanguageType.Introduce)}
            point={5}
            status={2}
          />
        ) : null}
      </ScrollView>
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

export default VerifyTab
