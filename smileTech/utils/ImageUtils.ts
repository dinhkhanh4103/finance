import {Platform} from 'react-native'
import {check, PERMISSIONS, RESULTS, request} from 'react-native-permissions'
import ImagePicker, {ImageOrVideo, Options} from 'react-native-image-crop-picker'
import {showFlashMessageError} from '../helpers/messageHelper'

const permissionGallery =
  Platform.OS === 'android'
    ? PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE && PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
    : PERMISSIONS.IOS.PHOTO_LIBRARY
const permissionCamera = Platform.OS === 'android' ? PERMISSIONS.ANDROID.CAMERA : PERMISSIONS.IOS.CAMERA
export default {
  getImageGallery({
    callback,
    options = {cropping: false, mediaType: 'photo'},
  }: {
    callback: (img: ImageOrVideo | ImageOrVideo[]) => void
    options?: Options
  }) {
    check(permissionGallery).then(result => {
      switch (result) {
        case RESULTS.UNAVAILABLE:
          // SimpleToast.show(
          //   'Không có quyền truy cập ảnh, vui lòng cho phép trong cài đặt',
          //   SimpleToast.SHORT,
          // );

          showFlashMessageError('Không có quyền truy cập ảnh, vui lòng cho phép trong cài đặt')
          break
        case RESULTS.DENIED:
          request(permissionGallery).then(result2 => {
            if (result2 === RESULTS.GRANTED) {
              ImagePicker.openPicker(options).then(image => {
                callback(image)
              })
            } else {
              // SimpleToast.show('Pesmission not granted', SimpleToast.SHORT);

              showFlashMessageError('Không có quyền truy cập ảnh, vui lòng cho phép trong cài đặt')
            }
          })
          break
        case RESULTS.LIMITED:
          // SimpleToast.show(
          //   'The permission is limited: some actions are possible',
          //   SimpleToast.SHORT,
          // );

          showFlashMessageError('Không có quyền truy cập ảnh, vui lòng cho phép trong cài đặt')
          break
        case RESULTS.GRANTED:
          ImagePicker.openPicker(options)
            .then(image => {
              callback(image)
            })
            .catch(err => {})
          break
        case RESULTS.BLOCKED:
          // SimpleToast.show('Permission blocked!', SimpleToast.SHORT);

          showFlashMessageError('Không có quyền truy cập ảnh, vui lòng cho phép trong cài đặt')
          break
      }
    })
  },
  getImageCamera({
    callback,
    cropping = false,
    height,
    width,
  }: {
    callback: (img: ImageOrVideo) => void
    width?: number
    height?: number
    cropping?: boolean
  }) {
    check(permissionCamera).then(result => {
      switch (result) {
        case RESULTS.UNAVAILABLE:
          // SimpleToast.show(
          //   'Không có quyền truy cập ảnh, vui lòng cho phép trong cài đặt',
          //   SimpleToast.SHORT,
          // );
          showFlashMessageError('Không có quyền truy cập ảnh, vui lòng cho phép trong cài đặt')
          break
        case RESULTS.DENIED:
          request(permissionCamera).then(result3 => {
            if (result3 === 'granted') {
              ImagePicker.openCamera({
                width: width,
                height: height,
                cropping: cropping,
              }).then(image => {
                callback(image)
              })
            } else {
              // SimpleToast.show('Pesmission not granted', SimpleToast.SHORT);

              showFlashMessageError('Không có quyền truy cập ảnh, vui lòng cho phép trong cài đặt')
            }
          })
          break
        case RESULTS.LIMITED:
          // SimpleToast.show(
          //   'The permission is limited: some actions are possible',
          //   SimpleToast.SHORT,
          // );

          showFlashMessageError('Không có quyền truy cập ảnh, vui lòng cho phép trong cài đặt')
          break
        case RESULTS.GRANTED:
          ImagePicker.openCamera({
            width: width,
            height: height,
            cropping: cropping,
          }).then(image => {
            callback(image)
          })
          break
        case RESULTS.BLOCKED:
          // SimpleToast.show('Permission blocked!', SimpleToast.SHORT);

          showFlashMessageError('Không có quyền truy cập ảnh, vui lòng cho phép trong cài đặt')
          break
      }
    })
  },
}
