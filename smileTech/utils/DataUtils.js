import ApiUrl from 'app/api/ApiUrl'
import Colors from 'assets/colors/Colors'
import Images from 'assets/image/Images'
import {showMessage} from 'react-native-flash-message'
// import Clipboard from '@react-native-clipboard/clipboard'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import Clipboard from '@react-native-community/clipboard'
import {LanguageType} from '@smileTech/languages/locales/type'
import {Strings} from '@smileTech/languages/FunctionLanguage'
import {typeGender} from 'app/api/auth/auth.type'
import {enumCCCD} from 'app/type'
import moment from 'moment'
import PushNotificationIOS from '@react-native-community/push-notification-ios'
import {RESULTS, check, request} from 'react-native-permissions'
export function checkSuccessfully(res) {
  if (res?.success === true) {
    return true
  }
  if (res?.code === 0) {
    return true
  }
  return false
}
export default {
  formatCurrency(num) {
    return num.replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  },
  onCopy(str) {
    Clipboard.setString(str)
    showMessage({
      position: 'center',
      message: 'Copied',
      type: 'default',
      titleStyle: {
        fontSize: 12,
        lineHeight: appSize(14),
      },
    })
  },

  getConcatDateAndTime(date, time) {
    const first = date.split('T')[0]
    const end = time.split('T')[1]
    return first + 'T' + end
  },
  isValidDomain(domain) {
    const domainPattern = /^(?!:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,6}$/

    return domainPattern.test(domain)
  },
  isValidURL(url) {
    const urlPattern = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i

    return urlPattern.test(url)
  },
  checkNull(params = {}, isNotify = true) {
    let listKey = Object.keys(params)
    let value = Object.values(params).map(e => e)
    let isNull = 0
    for (let index = 0; index < listKey?.length; index++) {
      let e = listKey[index]
      if (typeof value[index] === 'object') {
        this.checkNull(value[index])
        return
      }
      if (!value[index] || value[index]?.length <= 0) {
        isNotify === true && showMessage(`${Strings(`${e}`)} ${Strings('notNull')}`)
        isNull = isNull + 1
        return true
      }
      if (e === 'email') {
        let valid = this.validMail(value[index])
        if (!valid) {
          isNotify === true && showMessage(`${Strings('validateMail')}`)
          return true
        }
      }
      if (e === 'phone') {
        let valid = this.validPhone(value[index])
        if (!valid) {
          isNotify === true && showMessage(`${Strings('validatePhone')}`)
          return true
        }
      }
    }
    return false
  },
  getGender(gender) {
    switch (gender) {
      case 0:
        return Strings('female')
      case 1:
        return Strings('male')
      default:
        return 'Không xác định'
    }
  },
  convertPhone(text) {
    text = text.trim()
    text = text.replace('0', '')
    return text
  },
  checkValidAndGetStyle(validState) {
    if (validState === undefined) {
      return {
        color: Colors.black,
      }
    }
    if (validState === true) {
      return {
        color: Colors.black,
      }
    }
    return {
      color: 'red',
    }
  },
  successfully(res) {
    if (res?.success === true) {
      return true
    }
    if (res?.code === 0) {
      return true
    }
    return false
  },
  checkErrResponse(res) {
    //      "ERROR_CODE_SUCCESS": 200,
    //     "ERROR_CODE_UNAUTHORIZED": 401,
    //     "ERROR_CODE_INVALID_USERNAME_OR_PASSWORD": 303,
    //     "ERROR_CODE_FORBIDDEN": 403,
    //     "ERROR_CODE_API_BAD_REQUEST": 400,
    //     "ERROR_CODE_API_NOT_FOUND": 404,
    //     "ERROR_CODE_OLD_PASSWORD_NOT_CORRECT": 405,
    //     "ERROR_CODE_EMAIL_EXIST": 406,
    //     "ERROR_CODE_EMAIL_DONT_EXIST": 417,
    //     "ERROR_CODE_ITEM_EXIST": 407,
    //     "ERROR_CODE_ITEM_NOT_EXIST": 408,
    //     "ERROR_CODE_UPLOAD_ERROR": 409,
    //     "ERROR_CODE_IMPORT_CSV_FAIL": 410,
    //     "ERROR_CODE_ITEM_IN_USE": 411,
    //     "ERROR_CODE_WORK_ORDER_IS_ACTIVE": 412,
    //     "ERROR_CODE_PROJECT_IS_ACTIVE": 413,
    //     "ERROR_CODE_CHANGE_STATUS_NOT_SUCCESS": 414,
    //     "ERROR_CODE_LOCKED_ACCOUNT_TEMPORARILY": 415,
    //     "ERROR_CODE_LOCKED_ACCOUNT_PERMANENTLY": 416,
    //     "ERROR_CODE_INVALID_PARAMETER": 422,
    //     "ERROR_CODE_SYSTEM_ERROR": 500,
    //     "ERROR_CODE_SERVER_TEMPORARILY_UNAVAILABLE": 503,
    if (typeof res === 'string') {
      return res
    }
    switch (res?.status) {
      case 404:
        return Strings('notExist')
      case 401:
        return Strings('errorAuth')
      case 406:
        return Strings('existed')
      case 407:
        return Strings('existed')
      case 403:
        return Strings('notPermission')
      case 500:
        return 'aaaaa'
      case 405:
        return Strings('wrongOldPassword')
      case 303:
        return Strings('validUserOrPass')
      case 417:
        return Strings('emailNotExit')
      default:
        return Strings(LanguageType.error)
    }
  },

  // getImageUrl(images, defaultImage = undefined) {
  //   // getImageUrl(images, id = 0, defaultImage) {
  //   if (defaultImage === undefined) {
  //     defaultImage = Images.error_network
  //   }

  //   if (images === null || images === '') {
  //     return defaultImage
  //   }

  //   if (typeof images === 'number') {
  //     return images
  //   }

  //   if (typeof images === 'string') {
  //     if (images === '') {
  //       return defaultImage
  //     }
  //     if (images.startsWith('https://') || images.startsWith('http://') || images.startsWith('file://')) {
  //       return {uri: images}
  //     }
  //     return {
  //       uri: ApiUrl.host + images,
  //     }
  //   }
  //   if (images?.length === 0) {
  //     return defaultImage
  //   }
  //   if (images?.length === undefined) {
  //     if (images?.path !== undefined) {
  //       if (images?.path.startsWith('/')) {
  //         return {uri: 'file://' + images?.path}
  //       }
  //       return {uri: images?.path}
  //     }
  //     if (images?.url !== undefined) {
  //       return {uri: ApiUrl.host + images?.url}
  //     }
  //   } else {
  //     if (images[0]?.url === 'undefined' || images[0]?.url === null || images[0]?.url === '') {
  //       return defaultImage
  //     }
  //     if (
  //       images[0]?.url.startsWith('https://') ||
  //       images[0]?.url.startsWith('http://') ||
  //       images[0]?.url.startsWith('file://')
  //     ) {
  //       return {uri: images[0]?.url}
  //     }
  //     if (!images[0]?.url?.startsWith('/')) {
  //       return {uri: ApiUrl.host + '/' + images[0].url}
  //     }
  //     return {uri: ApiUrl.host + images[0].url}
  //   }
  //   return defaultImage
  // },
  getImageUrl(images, defaultImage = Images.error_network) {
    if (images === null || images === '') {
      return defaultImage
    }

    if (typeof images === 'number') {
      return images
    }

    if (typeof images === 'string') {
      if (images === '') {
        return defaultImage
      }
      if (images.match(/^(https?|file):\/\//)) {
        return {uri: images}
      }
      return {
        uri: ApiUrl.host + images,
      }
    }

    if (Array.isArray(images) && images.length > 0) {
      const firstImageUrl = images[0]?.url || ''
      if (firstImageUrl === '') {
        return defaultImage
      }
      if (firstImageUrl.match(/^(https?|file):\/\//)) {
        return {uri: firstImageUrl}
      }
      const imageUrl = firstImageUrl.startsWith('/') ? firstImageUrl : '/' + firstImageUrl
      return {uri: ApiUrl.host + imageUrl}
    }

    if (typeof images === 'object') {
      const path = images.path || images.url || ''
      if (path === '') {
        return defaultImage
      }
      // if (path.startsWith('/')) {
      //   return {uri: 'file://' + path}
      // }
      if (path?.match(/^(https?|file):\/\//)) {
        return {uri: path}
      }
      return {uri: ApiUrl.host + path}
    }

    return defaultImage
  },

  stringNullOrEmpty(str) {
    return str === undefined || str === null || str.trim() === ''
  },
  trimNumber(number) {
    return number.replace(/[^\d]/g, '')
  },
  validPassword(value) {
    let valid = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/
    return valid.test(value)
  },
  hasUpperCase(str) {
    //kiểm tra có kí tự viết hoa không
    return /[A-Z]/.test(str)
  },
  hasNumber(str) {
    //kiểm tra có số không
    return /\d/.test(str)
  },
  validPhone(number) {
    return /^((\+84\d{9})|\d{10})\b/.test(number)
  },
  validPhoneSameNumber(text) {
    const reg = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im

    function hasFiveSameDigits() {
      const digits = text.replace(/\D/g, '') // Lọc lấy chỉ các chữ số
      const sortedDigits = digits.split('').sort().join('') // Sắp xếp chữ số theo thứ tự tăng dần
      const regex = /(\d)\1{5}/ // Biểu thức chính quy kiểm tra chứa 6 chữ số giống nhau
      return regex.test(sortedDigits)
    }
    if (text.length > 10 || reg.test(text) === false || hasFiveSameDigits(text)) {
      return false
    } else {
      return true
    }
  },
  validName(name) {
    if (name === null || name === undefined || name.length < 3 || /^\d/.test(name)) {
      return false
    }
    return true
  },
  validMail(email) {
    // Biểu thức chính quy cho địa chỉ email
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/

    // Sử dụng test() để kiểm tra địa chỉ email với biểu thức chính quy
    return emailRegex.test(email)
  },
  validEmailOnly(email) {
    let re = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[a-zA-Z0-9-]+\.)+(?:com|vn)$/

    if (re.test(email)) {
      return true
    } else {
      return false
    }
  },

  validPassport(value) {
    if (!(value?.length > 5)) {
      return false
    }
    return true
  },
  xoaDau(str) {
    str = str?.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a')
    str = str?.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e')
    str = str?.replace(/ì|í|ị|ỉ|ĩ/g, 'i')
    str = str?.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o')
    str = str?.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u')
    str = str?.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y')
    str = str?.replace(/đ/g, 'd')
    str = str?.replace(/À|Á|Ạ|Ả|Ã|Â|Ầ|Ấ|Ậ|Ẩ|Ẫ|Ă|Ằ|Ắ|Ặ|Ẳ|Ẵ/g, 'A')
    str = str?.replace(/È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ/g, 'E')
    str = str?.replace(/Ì|Í|Ị|Ỉ|Ĩ/g, 'I')
    str = str?.replace(/Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ/g, 'O')
    str = str?.replace(/Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ/g, 'U')
    str = str?.replace(/Ỳ|Ý|Ỵ|Ỷ|Ỹ/g, 'Y')
    str = str?.replace(/Đ/g, 'D')
    // Some system encode vietnamese combining accent as individual utf-8 characters
    // Một vài bộ encode coi các dấu mũ, dấu chữ như một kí tự riêng biệt nên thêm hai dòng này
    str = str?.replace(/\u0300|\u0301|\u0303|\u0309|\u0323/g, '') // ̀ ́ ̃ ̉ ̣  huyền, sắc, ngã, hỏi, nặng
    str = str?.replace(/\u02C6|\u0306|\u031B/g, '') // ˆ ̆ ̛  Â, Ê, Ă, Ơ, Ư
    // Remove extra spaces
    // Bỏ các khoảng trắng liền nhau
    str = str?.replace(/ + /g, ' ')
    str = str?.trim()
    return str
  },
  removePunctuations(str) {
    // Remove punctuations
    // Bỏ dấu câu, kí tự đặc biệt
    str = str?.replace(
      // eslint-disable-next-line no-useless-escape
      /!|@|%|\^|\*|\(|\)|\+|\=|\<|\>|\?|\/|,|\.|\:|\;|\'|\"|\&|\#|\[|\]|~|\$|_|`|-|{|}|\||\\/g,
      ' ',
    )
    return str
  },
  onSearch(text, data) {
    if (text === null || text === undefined || text.length === 0) {
      return data
    } else {
      let newData = data?.filter(
        el => this.xoaDau(el?.name.toLowerCase()).indexOf(this.xoaDau(text?.toLowerCase())) !== -1,
      )
      return newData
    }
  },
  searchByName(name, data) {
    if (name === null || name === undefined || name.length === 0) {
      return data
    } else {
      const regex = new RegExp(name, 'gi')
      return data.filter(item => regex.test(item.name))
    }
  },
  removeFirstDistrict(name) {
    return name
      ?.replace('Quan', '')
      ?.replace('Quận', '')
      ?.replace('Q ', '')
      ?.replace('Huyện', '')
      ?.replace('Huyen', '')
      ?.replace('H ', '')
  },
  convertMoney(money) {
    if (money === '') {
      return null
    }
    if ((money === undefined && money?.length <= 0, money === null)) {
      return money
    }
    for (let i = 0; i < money?.length; i++) {
      money = money.replace('.', '')
    }
    return parseInt(money)
  },
  getCodeOnePay(url) {
    let index = url.indexOf('vpc_MerchTxnRef')
    let str = url.substring(index + 16, index + 26)
    return str
  },
  tranformPrice(price, separateType) {
    if (!price) {
      return '0'
    }
    let s = price?.toString()
    if (separateType === 'k') {
      const length = s.length
      if (length <= 3 && length > 0) {
        return `${s}`
      } else if (length > 0) {
        return `${s.substring(0, length - 3)}k`
      }
      return '0'
    }
    let length = s.length
    const mod = length % 3
    const count = ~~(length / 3)
    if (length > 3) {
      for (let i = count - 1; i >= 1; i--) {
        s = s.substring(0, i * 3 + mod) + separateType + s.substring(i * 3 + mod)
      }
    }
    if (length > 3 && count === 1) {
      s = s.substring(0, mod) + separateType + s.substring(mod)
    }
    return s
  },
  formatNumber(number = 0) {
    if (number >= 1000000) {
      return (number / 1000000).toFixed(1) + 'M'
    } else if (number >= 1000) {
      return (number / 1000).toFixed(1) + 'K'
    } else {
      return number
    }
  },
  getUserAvatar(url) {
    if (url != null && url !== '') {
      return url
    } else {
      return Images.defaultAvatar
    }
  },
  isNullOrEmpty(text) {
    return text === null || text.trim() === ''
  },
  dateList() {
    let _data = []
    for (let i = 0; i < 30; i++) {
      let date = i < 10 ? '0' + i : i
      _data.push({
        date: date,
      })
    }
    return _data
  },
  showGender(a) {
    switch (a) {
      case typeGender.MAN:
        return 'Nam'
      case typeGender.WOMAN:
        return 'Nữ'

      default:
        return 'Khác'
    }
  },
  getAddress(address) {
    const homeNumber = address?.details ? address.details + ', ' : ''
    const ward = address?.ward ? address?.ward?.name + ', ' : ''
    const district = address?.district ? address?.district?.name + ', ' : ''
    const city = address?.city ? address?.city?.name : ''
    return homeNumber + ward + district + city
  },
  showCCCD(value) {
    switch (value) {
      case enumCCCD.CCCD:
        return 'Căn cước công dân gắn chip'

      case enumCCCD.CMTND:
        return 'Chứng minh nhân dân'

      default:
        return ''
    }
  },

  //Lấy tên tỉnh vn
  getProvinceName(id) {
    switch (id) {
      case 1:
        return 'An Giang'
      case 2:
        return 'Bà Rịa - Vũng Tàu'
      case 3:
        return 'Bắc Giang'
      case 4:
        return 'Bắc Kạn'
      case 5:
        return 'Bạc Liêu'
      case 6:
        return 'Bắc Ninh'
      case 7:
        return 'Bến Tre'
      case 8:
        return 'Bình Định'
      case 9:
        return 'Bình Dương'
      case 10:
        return 'Bình Phước'
      case 11:
        return 'Bình Thuận'
      case 12:
        return 'Cà Mau'
      case 13:
        return 'Cần Thơ'
      case 14:
        return 'Cao Bằng'
      case 15:
        return 'Đà Nẵng'
      case 16:
        return 'Đắk Lắk'
      case 17:
        return 'Đắk Nông'
      case 18:
        return 'Điện Biên'
      case 19:
        return 'Đồng Nai'
      case 20:
        return 'Đồng Tháp'
      case 21:
        return 'Gia Lai'
      case 22:
        return 'Hà Giang'
      case 23:
        return 'Hà Nam'
      case 24:
        return 'Hà Nội'
      case 25:
        return 'Hà Tĩnh'
      case 26:
        return 'Hải Dương'
      case 27:
        return 'Hải Phòng'
      case 28:
        return 'Hậu Giang'
      case 29:
        return 'Hưng Yên'
      case 30:
        return 'Hưng Yên'
      case 31:
        return 'Khánh Hoà'
      case 32:
        return 'Kiên Giang'
      case 33:
        return 'Kon Tum'
      case 34:
        return 'Lai Châu'
      case 35:
        return 'Lâm Đồng'
      case 36:
        return 'Lạng Sơn'
      case 37:
        return 'Lào Cai'
      case 38:
        return 'Long An'
      case 39:
        return 'Nam Định'
      case 40:
        return 'Nghệ An'
      case 41:
        return 'Ninh Bình'
      case 42:
        return 'Ninh Thuận'
      case 43:
        return 'Phú Thọ'
      case 44:
        return 'Phú Yên'
      case 45:
        return 'Quảng Bình'
      case 46:
        return 'Quảng Nam'
      case 47:
        return 'Quảng Ngãi'
      case 48:
        return 'Quảng Ninh'
      case 49:
        return 'Quảng Trị'
      case 50:
        return 'Sóc Trăng'
      case 51:
        return 'Sơn La'
      case 52:
        return 'Tây Ninh'
      case 53:
        return 'Thái Bình'
      case 54:
        return 'Thái Nguyên'
      case 55:
        return 'Thanh Hoá'
      case 56:
        return 'Thừa Thiên Huế'
      case 57:
        return 'Tiền Giang'
      case 58:
        return 'Thành phố Hồ Chí Minh'
      case 59:
        return 'Trà Vinh'
      case 60:
        return 'Tuyên Quang'
      case 61:
        return 'Vĩnh Long'
      case 62:
        return 'Vĩnh Phúc'
      case 63:
        return 'Yên Bái'
      default:
        return
    }
  },
  getNameCar(id) {
    switch (id) {
      case 1:
        return 'BMW'
      case 2:
        return 'Lexus'
      case 3:
        return 'Porsche'
      case 4:
        return 'MG'
      case 5:
        return 'Toyota'
      case 6:
        return 'Mercedes'
      case 7:
        return 'Audi'
      case 8:
        return 'KIA'
      case 9:
        return 'McLaren'
      case 10:
        return 'Ferrari'
      case 11:
        return 'Nissan'
      case 12:
        return 'Mitshubishi'
      // Thêm các trường hợp cho các id khác ở đây...
      default:
        return undefined
    }
  },

  formatMoney(number) {
    if (!number || number === undefined || number == null) {
      return '0 VND'
    } else if (number >= 1000000000) {
      const billion = (number / 1000000000).toFixed(1)
      return billion.endsWith('.0') ? `${parseInt(billion)} tỷ VND` : `${billion} tỷ VND`
    } else if (number >= 1000000) {
      const million = (number / 1000000).toFixed(1)
      return million.endsWith('.0') ? `${parseInt(million)} triệu VND` : `${million} triệu VND`
    } else if (number >= 1000) {
      const thousand = (number / 1000).toFixed(0)
      return `${thousand}K VND`
    } else {
      return `${number?.toString()?.replace(/\B(?=(\d{3})+(?!\d))/g, '.')} VND`
    }
  },

  formatFileSize(sizeInBytes) {
    if (sizeInBytes === null || sizeInBytes === undefined) {
      return '0 KB'
    } else if (sizeInBytes < 1000) {
      return sizeInBytes + ' KB'
    } else {
      const sizeInMB = sizeInBytes / 1000
      return sizeInMB.toFixed(2) + ' MB'
    }
  },
  validateSpecialCharacters(inputString) {
    // Tạo một biểu thức chính quy để tìm ký tự đặc biệt ngoại trừ `, /, -, ', và "
    const pattern = /[!@#$%^&*()_+=<>?:{}|`\\\[\\]\\\\;,.\\s]/

    // Sử dụng test() để kiểm tra xem chuỗi có chứa ký tự đặc biệt không
    return !pattern.test(inputString)
  },
  //Hàm này lấy khoảng thời gian quá khứ
  getTimeAgo(specificDate) {
    // Chuyển ngày vào dưới dạng đối tượng Moment
    const momentDate = moment(specificDate)

    // Tính toán số ngày giữa ngày cụ thể và ngày hiện tại
    const daysAgo = moment().diff(momentDate, 'days')

    // Tính toán số tháng giữa ngày cụ thể và ngày hiện tại
    const monthsAgo = moment().diff(momentDate, 'months')

    // Tính toán số năm giữa ngày cụ thể và ngày hiện tại
    const yearsAgo = moment().diff(momentDate, 'years')

    // Kiểm tra nếu cùng ngày thì trả về ngày
    if (daysAgo === 0) {
      return moment(specificDate).format('HH:mm')
    }
    // Xác định loại khoảng thời gian dựa trên số ngày, tháng hoặc năm
    if (yearsAgo > 0) {
      return `${yearsAgo} năm trước`
    } else if (monthsAgo > 0) {
      return `${monthsAgo} tháng trước`
    } else if (daysAgo > 0) {
      return `${daysAgo} ngày trước`
    } else {
      return 'Hôm nay hoặc trong tương lai'
    }
  },
  checkMp4(t) {
    if (t?.toLowerCase().endsWith('.mp4')) {
      return true
    } else {
      return false
    }
  },
  getCharacterAfterSlash(inputString) {
    const parts = inputString.split('/')
    if (parts.length >= 2) {
      return parts[1]
    } else {
      return null // Trường hợp không có ký tự sau dấu '/'
    }
  },
  validateAddress(str) {
    const tmp = this.xoaDau(str)
    return /^[a-zA-Z0-9\/,\- ]*$/.test(tmp)
  },
  containsOnlyDigits(inputString) {
    // kiểm tra string có chỉ bao gồm số hay không
    return /^\d+$/.test(inputString)
  },
  validateName(str) {
    if (str.length < 3) {
      return false
    }
    return /^[a-zA-ZÀ-ỹ\s]{3,}$/.test(str)
  },
}

export const checkPermissionNotification = async () => {
  if (AppConstant.IS_IOS) {
    PushNotificationIOS.requestPermissions({
      alert: true, // Cho phép hiển thị thông báo
      badge: true, // Cho phép hiển thị số trên icon của ứng dụng
      sound: true, // Cho phép phát âm thanh khi nhận được thông báo
    })
      .then(permissions => {
        return true
      })
      .catch(err => {})
  } else {
    try {
      const result = await check('android.permission.POST_NOTIFICATIONS')
      if (result !== RESULTS.GRANTED) {
        const permissionResult = await request('android.permission.POST_NOTIFICATIONS')
        return permissionResult === RESULTS.GRANTED
      }
      return true
    } catch (error) {
      return false
    }
  }
  return true
}
export function filterObject(obj) {
  const filteredObj = {}
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const value = obj[key]
      if (value !== '' && value !== undefined) {
        filteredObj[key] = value
      }
    }
  }
  return filteredObj
}
export function deepNullCheck(obj) {
  if (obj === null || obj === '') {
    return true
  }

  if (typeof obj === 'object') {
    for (const key in obj) {
      if (obj.hasOwnProperty(key) && deepNullCheck(obj[key])) {
        return true
      }
    }
  }

  return false
}
