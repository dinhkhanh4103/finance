import React from 'react'
import {FlatList, StyleSheet, TouchableOpacity} from 'react-native'

import AppBlock, {keyExtractor} from '@smileTech/elements/AppBlock'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import {developing} from 'app/component/alert/alertDeveloping'
import IconMoney from 'assets/icon/IconMoney'
import IconQrSmall from 'assets/icon/IconQrSmall'
import {useTranslation} from 'react-i18next'
import AppButton from '@smileTech/elements/AppButton'
import AppImage from '@smileTech/elements/AppImage'
import DataUtils from '@smileTech/utils/DataUtils'
import {MotiView} from 'moti'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'

const HeaderWallet = () => {
  const {t} = useTranslation()
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const goToQrScreen = () => navigate('QrScreen')

  const renderItemMember = ({index}: {index: number}) => (
    <MotiView
      from={{opacity: 0, translateX: 0}}
      animate={{opacity: 1, translateX: 0}}
      transition={{delay: 150 + index * 50}}>
      <AppButton block width={80} mr={12} onPress={developing} height={116}>
        <AppImage
          width={48}
          height={48}
          radius={48}
          source={DataUtils.getImageUrl(
            'https://play-lh.googleusercontent.com/mVrfIXxFLMO7hb3IrY4YRwKRJyXAaJ3X7ST3Qs2VkCQezDRxx1AMCtTCVAYK5hHHKqQ',
          )}
        />
        <AppText numberOfLines={2} center mt={8} black>
          Phạm Văn Tuấn
        </AppText>
      </AppButton>
    </MotiView>
  )
  return (
    <AppBlock flex>
      <MotiView
        from={{opacity: 0, translateX: 0}}
        animate={{opacity: 1, translateX: 0}}
        transition={{delay: 100}}>
        <AppBlock
          shadow
          width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
          background={light.white}
          radius={16}
          row
          center
          mh={AppConstant.APP_ALIGNMENT_DEFAULT}
          space="between"
          mv={16}
          padding={[12, 30]}>
          <TouchableOpacity style={styles.center} onPress={developing}>
            <IconMoney />
            <AppText>{t(LanguageType.Recharge)}</AppText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.center} onPress={developing}>
            <IconMoney />
            <AppText>{t(LanguageType.TransferMoney)}</AppText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.center} onPress={goToQrScreen}>
            <IconQrSmall />
            <AppText>{t(LanguageType.QR)}</AppText>
          </TouchableOpacity>
        </AppBlock>
      </MotiView>
      <MotiView
        from={{opacity: 0, translateX: 0}}
        animate={{opacity: 1, translateX: 0}}
        transition={{delay: 150}}>
        <AppText ml={AppConstant.APP_ALIGNMENT_DEFAULT} size={14} weight="600" mb={12}>
          {t(LanguageType.RecentTransactions)}
        </AppText>
        <FlatList
          contentContainerStyle={styles.flatListMember}
          horizontal
          showsHorizontalScrollIndicator={false}
          data={new Array(20).fill(0)}
          keyExtractor={keyExtractor}
          renderItem={renderItemMember}
        />
      </MotiView>
      <MotiView
        from={{opacity: 0, translateX: 0}}
        animate={{opacity: 1, translateX: 0}}
        transition={{delay: 200}}>
        <AppBlock row center space="between" ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
          <AppText size={14} weight="600" mb={12}>
            {t(LanguageType.RecentTransactions)}
          </AppText>
          <TouchableOpacity onPress={developing}>
            <AppText>{t(LanguageType.seeMore)}</AppText>
          </TouchableOpacity>
        </AppBlock>
      </MotiView>
    </AppBlock>
  )
}

export default HeaderWallet

const styles = StyleSheet.create({
  flatListMember: {
    marginLeft: AppConstant.APP_ALIGNMENT_DEFAULT,
    height: appSize(116),
    flexGrow: 1,
  },
  center: {
    alignItems: 'center',
  },
})
