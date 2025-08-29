import React, {ReactNode} from 'react'
import {ActionSheetProvider} from '@expo/react-native-action-sheet'
import {NavigationContainer} from '@react-navigation/native'
import {I18nextProvider} from 'react-i18next'
import FlashMessage from 'react-native-flash-message'
import {Provider} from 'react-redux'
import {store} from '../../app/redux/store'
import i18n from '../languages/i18n'
import {SafeAreaProvider} from 'react-native-safe-area-context'
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import RNBootSplash from 'react-native-bootsplash'
import {MenuProvider} from 'react-native-popup-menu'
import {GestureHandlerRootView} from 'react-native-gesture-handler'

type Props = {
  children: ReactNode
  onReady?: () => void
}

export default function AppProvider(props: Props) {
  const queryClient = new QueryClient()

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <ActionSheetProvider>
          <MenuProvider>
            <NavigationContainer onReady={() => RNBootSplash.hide({fade: true, duration: 500})}>
              <QueryClientProvider client={queryClient}>
                <GestureHandlerRootView style={{flex: 1}}>
                  <I18nextProvider i18n={i18n}>{props.children}</I18nextProvider>
                </GestureHandlerRootView>
              </QueryClientProvider>
            </NavigationContainer>
          </MenuProvider>
        </ActionSheetProvider>
        <FlashMessage
          // textProps={{allowFontScaling: true}}
          position="top"
          duration={1000}
          // statusBarHeight={StatusBar.currentHeight}
        />
      </SafeAreaProvider>
    </Provider>
  )
}
