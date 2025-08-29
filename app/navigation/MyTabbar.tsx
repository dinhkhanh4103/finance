/* eslint-disable @typescript-eslint/no-explicit-any */
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppButton from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import {RootState} from 'app/redux/store'
import IconAccuracy from 'assets/icon/IconAccuracy'
import IconCredit from 'assets/icon/IconCredit'
import IconFocusCredit from 'assets/icon/IconFocusCredit'
import IconFocusHome from 'assets/icon/IconFocusHome'
import IconFocusUserHome from 'assets/icon/IconFocusUserHome'
import IconFocusWallet from 'assets/icon/IconFocusWallet'
import IconHome from 'assets/icon/IconHome'
import IconUserHome from 'assets/icon/IconUserHome'
import IconWallet from 'assets/icon/IconWallet'
import {t} from 'i18next'
import {cloneElement} from 'react'
import React, {StyleSheet, TouchableOpacity} from 'react-native'
import {useSelector} from 'react-redux'
import {ParamsRootNav} from './params'
type Props = {
  state: any
  descriptors: any
  navigation: any
}

const home = LanguageType.home
const point = LanguageType.transactionPoint
const credit = LanguageType.credit
const personal = LanguageType.individual

const tabIcons = [
  {
    icon: <IconHome />,
    iconActive: <IconFocusHome width={35} />,
    label: home,
  },
  {
    icon: <IconWallet />,
    iconActive: <IconFocusWallet width={35} />,
    label: point,
    // label: 'Ví',
  },
  {
    icon: <IconCredit />,
    iconActive: <IconFocusCredit width={35} />,
    label: credit,
  },
  {
    icon: <IconUserHome />,
    iconActive: <IconFocusUserHome width={35} />,
    label: personal,
  },
]
export default function MyTabbar({state, descriptors, navigation}: Props) {
  const {userInfo} = useSelector((stateRedux: RootState) => stateRedux.userInfoSlice)
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const goToVerify = () => {
    navigate('VerifyInfoScreen')
  }
  return (
    <AppBlock style={styles.container}>
      {state.routes.map((route: {key: string | number; name: any}, index: number) => {
        const {options} = descriptors[route.key]
        // const label =
        //   options.tabBarLabel !== undefined
        //     ? options.tabBarLabel
        //     : options.title !== undefined
        //     ? options.title
        //     : route.name
        const isFocused = state.index === index

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          })

          if (!isFocused && !event.defaultPrevented) {
            // The `merge: true` option makes sure that the params inside the tab screen are preserved
            navigation.navigate({name: route.name, merge: true})
          }
        }
        return (
          <TouchableOpacity
            key={index}
            accessibilityRole="button"
            accessibilityState={isFocused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            style={styles.iconStyle}>
            {isFocused ? cloneElement(tabIcons[index].iconActive) : cloneElement(tabIcons[index].icon)}
            {isFocused && (
              <AppText mt={2} primary bold>
                {t(tabIcons[index].label)}
              </AppText>
            )}
          </TouchableOpacity>
        )
      })}
      {userInfo.showModalVerify && (
        <AppBlock height={120} background={light.transparent} style={styles.container2}>
          <AppButton width={428} height={96} mb={-1} default white style={styles.button} onPress={goToVerify}>
            <IconAccuracy />
            <AppBlock ml={12}>
              <AppText black size={14} weight="600" mb={8}>
                {t(LanguageType.accuracy)}
              </AppText>
              <AppText black style={styles.mw320}>
                {t(LanguageType.detailAccuracy)}
              </AppText>
            </AppBlock>
          </AppButton>
        </AppBlock>
      )}
    </AppBlock>
  )
}
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: appSize(75),
    shadowColor: '#000000',
    shadowOpacity: 0.25,
    shadowRadius: appSize(10),
    shadowOffset: {
      width: 1,
      height: 1,
    },
    zIndex: 1,
    elevation: 10,
    borderTopRightRadius: appSize(4),
    borderTopLeftRadius: appSize(4),
    backgroundColor: 'white',
  },
  iconStyle: {
    alignItems: 'center',
    width: AppConstant.WIDTH / 3.9,
    justifyContent: AppConstant.IS_ANDROID ? 'center' : 'flex-start',
  },
  mw320: {
    maxWidth: appSize(320),
  },
  button: {
    // zIndex: 10,
    borderBottomRightRadius: 0,
    borderBottomLeftRadius: 0,
    borderWidth: 0,
    shadowOffset: {
      width: 0,
      height: -6,
    },
    flexDirection: 'row',
    padding: appSize(16),
    justifyContent: 'flex-start',
    shadowColor: light.text,
    shadowOpacity: 0.2,
    shadowRadius: 3,
    zIndex: 2,
    elevation: 10,
  },
  container2: {
    overflow: 'hidden',
    bottom: appSize(75),
    position: 'absolute',
    justifyContent: 'flex-end',
  },
})
