// import {ColorSchemeName, StatusBar, Platform} from 'react-native'
// import {useTheme, configureFonts, DarkTheme, DefaultTheme} from 'react-native-paper'
// import {Theme} from 'react-native-paper/lib/typescript/types'

// import {appSize} from '../config/AppConstant'
// import {AppThemeType} from '../context/AppContext'

// import dark from './dark'
// import light from './light'
// import {AppFonts, AppTheme} from './type'

// export const sizes = {
//   font: appSize(14),
//   radius: appSize(4),
//   padding: appSize(16),

//   icon: appSize(24),
//   input: appSize(14),

//   buttonHeight: appSize(50),
//   buttonText: appSize(18),

//   //font size
//   title: 20,
//   headline: 24,
//   subheading: 16,
//   paragraph: appSize(35),
//   caption: 12,
// }

// export const fonts = {
//   black: 'Roboto-Black',
//   extraBold: 'Roboto-ExtraBold',
//   bold: 'Roboto-Bold',
//   semiBold: 'Roboto-SemiBold',
//   medium: 'Roboto-Medium',
//   regular: 'Roboto-Regular',
//   light: 'Roboto-Light',
//   extraLight: 'Roboto-ExtraLight',
//   thin: 'Roboto-Thin',
//   inter: {
//     black: 'Inter-Black',
//     extraBold: 'Inter-ExtraBold',
//     bold: 'Inter-Bold',
//     semiBold: 'Inter-SemiBold',
//     medium: 'Inter-Medium',
//     regular: 'Inter-Regular',
//     light: 'Inter-Light',
//     extraLight: 'Inter-ExtraLight',
//     thin: 'Inter-Thin',
//   },
// }

// const initFont: AppFonts = {
//   bold: {
//     fontFamily: fonts.bold,
//   },
//   semiBold: {
//     fontFamily: fonts.semiBold,
//   },
//   medium: {
//     fontFamily: fonts.medium,
//   },
//   regular: {
//     fontFamily: fonts.regular,
//   },
//   light: {
//     fontFamily: fonts.light,
//   },
//   thin: {
//     fontFamily: fonts.thin,
//   },
// }

// const fontConfig = {
//   ios: initFont,
//   android: initFont,
// }

// export const CustomLightTheme: Theme = {
//   ...DefaultTheme,
//   colors: {
//     ...light,
//   },
//   fonts: configureFonts(fontConfig),
// }

// export const CustomDarkTheme: Theme = {
//   ...DarkTheme,
//   colors: {
//     ...dark,
//   },
//   fonts: configureFonts(fontConfig),
// }

// export function getAppTheme(
//   fixedTheme: AppThemeType,
//   theme: AppThemeType | undefined,
//   color: ColorSchemeName,
// ) {
//   if (fixedTheme !== 'auto') {
//     switch (fixedTheme) {
//       case 'light':
//         return CustomLightTheme
//       case 'dark':
//         return CustomDarkTheme
//     }
//   }
//   if (!theme || theme === 'auto') {
//     switch (color) {
//       case 'dark':
//         return CustomDarkTheme
//       case 'light':
//         return CustomLightTheme
//     }
//   }
//   return theme === 'light' ? CustomLightTheme : CustomDarkTheme
// }

// export function handlerStatusBar(currentTheme: Theme) {
//   if (currentTheme === CustomLightTheme) {
//     StatusBar.setBarStyle('light-content')
//     if (Platform.OS === 'android') {
//       StatusBar.setBackgroundColor('#FFFFFF')
//     }
//   } else {
//     if (Platform.OS === 'android') {
//       StatusBar.setBackgroundColor('#000000')
//     }
//     StatusBar.setBarStyle('light-content')
//   }
// }
// export const useAppTheme = () => useTheme() as AppTheme

import {ColorSchemeName, StatusBar} from 'react-native'
import {useTheme, configureFonts, MD3DarkTheme, DefaultTheme} from 'react-native-paper'
// import {Theme} from 'react-native-paper/lib/typescript/types'

import {appSize} from '../config/AppConstant'
import dark from './dark'
import light from './light'
import {AppFonts, AppTheme} from './type'
export type AppThemeType = 'auto' | 'light' | 'dark'

export const sizes = {
  font: 12,
  radius: appSize(12),
  padding: appSize(16),
  icon: appSize(24),
  input: appSize(14),
  buttonHeight: appSize(50),
  buttonText: 13,
  // font size
  title: 20,
  headline: 24,
  subheading: 16,
  paragraph: appSize(35),
  caption: 12,
}

// export const fonts = {
//   black: 'Roboto-Black',
//   extraBold: 'Roboto-ExtraBold',
//   bold: 'Roboto-Bold',
//   semiBold: 'Roboto-SemiBold',
//   medium: 'Roboto-Medium',
//   regular: 'Roboto-Regular',
//   light: 'Roboto-Light',
//   extraLight: 'Roboto-ExtraLight',
//   thin: 'Roboto-Thin',
//   inter: {
//     black: 'Inter-Black',
//     extraBold: 'Inter-ExtraBold',
//     bold: 'Inter-Bold',
//     semiBold: 'Inter-SemiBold',
//     medium: 'Inter-Medium',
//     regular: 'Inter-Regular',
//     light: 'Inter-Light',
//     extraLight: 'Inter-ExtraLight',
//     thin: 'Inter-Thin',
//   },
// }
export const fonts = {
  black: 'BeVietnamPro-Black',
  extraBold: 'BeVietnamPro-ExtraBold',
  bold: 'BeVietnamPro-Bold',
  semiBold: 'BeVietnamPro-SemiBold',
  medium: 'BeVietnamPro-Medium',
  regular: 'BeVietnamPro-Regular',
  light: 'BeVietnamPro-Light',
  extraLight: 'BeVietnamPro-ExtraLight',
  thin: 'BeVietnamPro-Thin',

  blackItalic: 'BeVietnamPro-BlackItalic',
  extraBoldItalic: 'BeVietnamPro-ExtraBoldItalic',
  boldItalic: 'BeVietnamPro-BoldItalic',
  semiBoldItalic: 'BeVietnamPro-SemiBoldItalic',
  mediumItalic: 'BeVietnamPro-MediumItalic',
  regularItalic: 'BeVietnamPro-RegularItalic',
  lightItalic: 'BeVietnamPro-LightItalic',
  extraLightItalic: 'BeVietnamPro-ExtraLightItalic',
  thinItalic: 'BeVietnamPro-ThinItalic',
}

const initFont: AppFonts = {
  bold: {fontFamily: fonts.bold},
  semiBold: {fontFamily: fonts.semiBold},
  medium: {fontFamily: fonts.medium},
  regular: {fontFamily: fonts.regular},
  light: {fontFamily: fonts.light},
  thin: {fontFamily: fonts.thin},
}

const fontConfig = {
  ios: initFont,
  android: initFont,
}

export const CustomLightTheme: Theme = {
  ...DefaultTheme,
  colors: {...light},
  fonts: configureFonts(fontConfig),
}

export const CustomDarkTheme: Theme = {
  ...MD3DarkTheme,
  colors: {...dark},
  fonts: configureFonts(fontConfig),
}

export function getAppTheme(
  fixedTheme: AppThemeType,
  theme: AppThemeType | undefined,
  color: ColorSchemeName,
): Theme {
  if (fixedTheme !== 'auto') {
    return fixedTheme === 'light' ? CustomLightTheme : CustomDarkTheme
  }
  return theme === 'light' || color === 'light' ? CustomLightTheme : CustomDarkTheme
}

export function handlerStatusBar(currentTheme: Theme): void {
  StatusBar.setBarStyle(currentTheme === CustomLightTheme ? 'light-content' : 'dark-content')
  StatusBar.setBackgroundColor(currentTheme === CustomLightTheme ? '#FFFFFF' : '#000000')
}

export const useAppTheme = (): AppTheme => useTheme() as AppTheme
