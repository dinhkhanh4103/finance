import React from 'react'
import {StyleSheet} from 'react-native'
import AppBlock from '@smileTech/elements/AppBlock'
import AppImage from '@smileTech/elements/AppImage'
import Images from 'assets/image/Images'
import LinearGradient from 'react-native-linear-gradient'
import {appSize} from '@smileTech/config/AppConstant'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'
import IconPayPal from 'assets/icon/IconPayPal'

const BankLinkItem = () => (
  <AppBlock style={styles.container}>
    <LinearGradient colors={['#1303CB', '#0079D1']} useAngle={true} angle={270}>
      <AppBlock row padding={[12, 16]} center>
        <AppImage source={Images.OnePay} width={48} height={48} />

        <AppBlock ml={12}>
          <AppText color={light.white} size={18} weight={'600'}>
            OnePay
          </AppText>
          <AppText color={light.white} size={12} mt={8}>
            1245 **** **** **92
          </AppText>
        </AppBlock>
      </AppBlock>

      <AppBlock style={styles.iconPayPal}>
        <IconPayPal width={100} />
      </AppBlock>
    </LinearGradient>
  </AppBlock>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: appSize(12),
    overflow: 'hidden',
  },
  iconPayPal: {
    position: 'absolute',
    right: appSize(40),
    top: appSize(-12),
  },
})

export default BankLinkItem
