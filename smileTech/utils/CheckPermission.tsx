import {LanguageType} from '@smileTech/languages/locales/type'
import {showAlertSetting} from 'app/component/permissions/Permisstions'
import {useTranslation} from 'react-i18next'
import {Alert, Linking} from 'react-native'
import {check, request, PERMISSIONS, RESULTS, Permission} from 'react-native-permissions'

// Hàm kiểm tra và yêu cầu quyền
export const useCheckAndRequestPermission = () => {
  const {t} = useTranslation()
  const checkAndRequestPermission = async (permission: Permission): Promise<void> => {
    const title = t(LanguageType.LocationAccessRequest) || 'Permission to Access Location'
    const message =
      t(LanguageType.ContentRequiresLocation) ||
      'For an optimal experience, this app requires access to your location to provide nearby services. Would you like to grant permission?'
    const cancel = t(LanguageType.Later || 'Later')
    const ok = t(LanguageType.ContinuePermi || 'Next')
    return new Promise<void>(async (resolve, reject) => {
      try {
        const permissionStatus = await check(permission)

        if (permissionStatus === RESULTS.GRANTED) {
          console.log(`Quyền ${permission} đã được cấp.`)
          resolve() // Quyền đã được cấp, resolve Promise
        } else if (permissionStatus === RESULTS.DENIED) {
          Alert.alert(
            title,
            message,
            [
              {
                text: cancel,
                // onPress: () => {
                //   console.log(`Quyền ${permission} đã bị từ chối.`)
                //   reject(`Quyền ${permission} đã bị từ chối.`) // Người dùng từ chối
                // },
                style: 'cancel',
              },
              {
                text: ok,
                onPress: async () => {
                  const requestPermissionResult = await request(permission)
                  if (requestPermissionResult === RESULTS.GRANTED) {
                    console.log(`Quyền ${permission} đã được cấp sau khi yêu cầu.`)
                    resolve() // Quyền đã được cấp sau khi yêu cầu, resolve Promise
                  } else if (requestPermissionResult === RESULTS.BLOCKED) {
                    console.log('Người dùng từ chối vĩnh viễn, yêu cầu mở cài đặt...')
                    showAlertSetting()
                  } else {
                    console.log(`Quyền ${permission} đã bị từ chối sau khi yêu cầu.`)
                    reject(`Quyền ${permission} đã bị từ chối sau khi yêu cầu.`) // Quyền bị từ chối
                  }
                },
              },
            ],
            {cancelable: false},
          )
        } else if (permissionStatus === RESULTS.BLOCKED || permissionStatus === RESULTS.UNAVAILABLE) {
          console.log(`Quyền ${permission} bị chặn hoặc không khả dụng.`)
          showAlertSetting()
          reject(`Quyền ${permission} bị chặn hoặc không khả dụng.`)
        } else {
          console.log(`Quyền ${permission} không được cấp.`)
          reject(`Quyền ${permission} không được cấp.`) // Quyền không được cấp, reject Promise
        }
      } catch (error) {
        console.error(`Lỗi khi kiểm tra quyền ${permission}: `, error)
        reject(`Lỗi khi kiểm tra quyền ${permission}: ${error}`) // Lỗi xảy ra, reject Promise
      }
    })
  }
  return checkAndRequestPermission
}

// Gọi hàm kiểm tra quyền bằng cách truyền tên quyền muốn kiểm tra
// checkPermission(PERMISSIONS.IOS.CAMERA) // Kiểm tra quyền truy cập camera trên iOS
// checkPermission(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE) // Kiểm tra quyền đọc bộ nhớ trên Android
