import Moment from 'moment'

Moment.locale('vi')
const DATE_MESSAGE_DURATION = 30 * 60 * 1000
export default {
  formatDate(format, date) {
    return Moment(date).format(format)
  },
  getDateFromString(format, dateStr) {
    let date = Moment(dateStr, format)
    return new Date(date.year(), date.month(), date.date())
  },
  addYear(date, value) {
    const year = date.getFullYear()
    const month = date.getMonth()
    const day = date.getDate()
    return new Date(year + value, month, day)
  },
  addDay(date, value) {
    const year = date.getFullYear()
    const month = date.getMonth()
    const day = date.getDate()
    return new Date(year, month, day + value)
  },
  getValidateTime() {
    return this.addDay(new Date(), 0.5).getTime()
  },
  getCurrentDate() {
    return new Date().getTime()
  },
  compareDate(date1, date2) {
    return date1.getTime() - date2.getTime()
  },
  trimDate(dateStr) {
    return dateStr === undefined ? '' : dateStr.substr(0, 10)
  },
  isSameMessageCluster(dateStr1, dateStr2) {
    return Math.abs(new Moment(dateStr2) - new Moment(dateStr1)) < DATE_MESSAGE_DURATION
  },
  isToday(dateStr) {
    return Moment(dateStr).isSame(Moment(), 'day')
  },
  isYesterday(dateStr) {
    return Moment(dateStr).isSame(Moment().subtract(1, 'day'), 'day')
  },

  addDays(dateObj, numDays) {
    dateObj.setDate(dateObj.getDate() + numDays)
    return dateObj
  },
  // addHour(hours, minute) {
  //     dateObj.setHours();
  //     return dateObj;
  // },

  moveDate(dateObj, numDays) {
    dateObj.setDate(dateObj.getDate() - numDays)
    return dateObj
  },
  timeMerge(date, time) {
    let _date = date?.time
    let _time = time?.time
    let mDate = new Date(_date).setHours(_time?.hours ?? _time, _time?.minute ?? 0)
    return mDate
  },
}
export function countDay(time) {
  const t = Date.parse(time)
  const now = new Date().getTime()
  let diff = Math.floor((now - t) / 1000)
  const day = Math.floor(diff / (60 * 60 * 24))
  return day
}
export const convertTimeFormNumber = (number = 0) => {
  let min = Math.floor(number / 60 === 60 ? 0 : number / 60)
  let second = number % 60
  let hours = Math.floor(number / (60 * 60))
  return `${hours > 0 ? hours : '00'}:${min > 0 ? min : '00'}:${second > 0 ? second : '00'}`
}
export function timeDiff(time) {
  let result = ''
  const t = Date.parse(time)
  const now = new Date().getTime()
  let diff = Math.floor((now - t) / 1000)
  const months = Math.floor(diff / (60 * 60 * 24 * 30))
  if (months > 0) {
    result = `${months} tháng trước`
  } else {
    const day = Math.floor(diff / (60 * 60 * 24))
    if (day > 0) {
      result = `${day} ngày trước`
    } else {
      const hour = Math.floor(diff / (60 * 60))
      if (hour > 0) {
        result = `${hour} giờ trước`
      } else {
        const minute = Math.floor(diff / 60)
        if (minute > 0) {
          result = `${minute} phút trước`
        } else {
          const second = Math.floor(diff)
          if (second > 0) {
            result = `${second} giây trước`
          } else {
            result = 'vừa xong'
          }
        }
      }
    }
  }
  return result
}
