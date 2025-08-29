/**
 * Javascript Currency Formatter.
 *
 * This is the JavaScript widget used for formatting currencies (IDR and USD).
 * You can change it according to your needs.
 *
 * Implemented in React Native version 0.53.0
 *
 * @link https://github.com/haifahrul/react-native-currency-formatter
 * @copyright Copyright (c) 2018 Afsyah.com
 * @license GPU
 * @author haifahrul <haifahrul@gmail.com>
 * @since 1.0
 */

let currencyCode = 'đ' // IDR or USD
const currencyPosition = 'right' // left or right
const thousandSeparator = '.'

function position(currency, value) {
  return currency === 'left' ? `${currencyCode}${value}` : `${value}${currencyCode}`
}

const CurrencyFormatter = (a, currencyCode1 = 'đ') => {
  currencyCode = currencyCode1
  let value = Math.floor(a).toString()

  if (
    value === '0' ||
    value === 'null' ||
    value === 'undefined' ||
    value === '0' ||
    typeof value !== 'string'
  ) {
    return position(currencyPosition, '0')
  }

  const currencyCheck = currencyCode.replace(/\s/g, '').toLowerCase()
  if (currencyCheck === 'idr' || currencyCheck === 'rp') {
    value = Math.ceil(a).toString()
  }

  const [wholePart, decimalPart] = value.split('.')
  const formattedWholePart = wholePart.replace(/\B(?=(\d{3})+(?!\d))/g, thousandSeparator)

  return position(
    currencyPosition,
    decimalPart ? `${formattedWholePart}${thousandSeparator}${decimalPart}` : formattedWholePart,
  )
}

export default CurrencyFormatter
