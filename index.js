/**
 * @format
 */
import 'react-native-gesture-handler'
import 'react-native-reanimated'
import {AppRegistry} from 'react-native'
import App from './App'
import {name as appName} from './app.json'
import('./ReactotronConfig').then(() => console.log('Reactotron Configured'))

import codePush from 'react-native-code-push'
import AppConstant from '@smileTech/config/AppConstant'

export const codePushOptions = {
  checkFrequency: codePush.CheckFrequency.ON_APP_START,

  deploymentKey: AppConstant.IS_ANDROID
    ? '1FPmOzG0LWhwwatG0sknX64xCMah8byM6lOLx'
    : '2SN817wJPt9u71l_s9g6WQNDQQYD1hQV2ANVh',
  installMode: codePush.InstallMode.IMMEDIATE,
  updateDialog: {
    title: 'Có cập nhật mới\n',
    optionalUpdateMessage:
      'Bạn phải cập nhật ứng dụng để tiếp tục sử dụng.\nKhông thoát ứng dụng cho đến khi quá trình cập nhật hoàn tất!',
    optionalIgnoreButtonLabel: 'Không, cảm ơn',
    optionalInstallButtonLabel: 'Cài đặt ngay',
  },
}
const AppWithCodePush = codePush(codePushOptions)(App)
AppRegistry.registerComponent(appName, () => (__DEV__ ? App : AppWithCodePush))
