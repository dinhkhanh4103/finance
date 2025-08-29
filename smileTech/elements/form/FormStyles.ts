// import light from '@vn.starlingtech/theme/light'
// import { sizes } from '@vn.starlingtech/theme/theming'
import {StyleSheet} from 'react-native'
import light from '../../theme/light'
import {sizes} from '../../theme/theming'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'

export default StyleSheet.create({
  appInputEye: {
    paddingRight: 55,
  },
  colorRed: {color: light.danger},
  disabled: {backgroundColor: light.disabled},
  eye: {
    alignItems: 'center',
    height: 50,
    justifyContent: 'center',
    position: 'absolute',
    right: 0,
    width: 50,
  },
  helperTxt: {
    color: light.danger,
    fontSize: 11,
    fontWeight: '300',
    lineHeight: 16,
    marginHorizontal: 1,
    marginTop: 8,
  },
  inline: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inlineLabel: {width: appSize(122)},
  input: {
    flex: 1,
    fontSize: sizes.font,
    height: '100%',
    paddingVertical: 0,
    paddingLeft: appSize(8),

    // borderColor:light
  },
  inputDisabled: {backgroundColor: light.inputDisabled},
  inputError: {
    borderColor: light.danger,
  },
  inputView: {
    alignItems: 'center',
    borderColor: light.inputBorder,
    borderRadius: 4,
    borderWidth: 1,
    flexDirection: 'row',
    height: appSize(48),
    justifyContent: 'center',
    marginBottom: 0,
    marginTop: 0,
    maxWidth: 600,
    paddingBottom: 0,
    paddingHorizontal: 16,
    paddingTop: 0,
    width: '100%',
  },
  item: {width: '100%'},
  itemInputInLine: {flexDirection: 'row', width: 120},
  labelContainer: {flexDirection: 'row', marginBottom: 8},
  radius5: {borderRadius: 5, paddingHorizontal: 7},
  textErr: {
    color: light.danger,
    marginTop: 5,
    textAlign: 'left',
  },
  dropdownFocus: {
    height: appSize(50),
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
    backgroundColor: 'white',
    borderRadius: appSize(12),
    padding: appSize(16),
    borderWidth: appSize(1),
    borderColor: light.primary_3,
    marginTop: appSize(8),
  },
  dropdown: {
    height: appSize(50),
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
    backgroundColor: 'white',
    borderRadius: appSize(12),
    padding: appSize(16),
    borderWidth: appSize(1),
    borderColor: '#C2C2C2',
    marginTop: appSize(8),
  },
})
