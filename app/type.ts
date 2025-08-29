export enum enumTypeLogin {
  EMAIL = 'EMAIL',
  GOOGLE = 'GOOGLE',
  APPLE = 'APPLE',
}

export enum enumPrice {
  LOW_TO_HIGH = 'tang_dan',
  HIGH_TO_LOW = 'giam_dan',
  UNDEFINED = '',
}
export enum enumNumber {
  FLOOR = 2,
  AUTO = 1,
}
export enum enumBiometry {
  TOUCH_ID = 'TouchID',
  FACE_ID = 'FaceID',
  BIOMETRICS = 'Biometrics',
}
export enum enumCCCD {
  CCCD = 1,
  CMTND = 2,
}

export type dataCityType = {
  label: string
  value: string
}
export type giftChatType = {
  _id: number
  text: string
  createdAt: Date
  user: {
    _id: number
    name?: string
    avatar?: string
  }
  sent?: boolean
  image?: string
  video?: string
  file?: fileChat
  audio?: string
}
export type fileChat = {
  url?: string
  file_type: string
  name: string
  size: string
}
export enum enumNotification {
  //Thiếu thông báo giao dịch
  CHAT = 1,
  CREATE_LOAN = 2,
  STATUS_LOAN = 3,
  UPDATE_ORDER = 4,
  STATUS_VERIFY = 5,
  REMIND = 6,
  NEW_DEVICE = 7,
}
export enum enumLogin {
  NEW = 0,
  SECOND = 1,
}
export enum enumIs_authenticated {
  UNVALIDATE = 0,
  waiting_confirmation = 1,
  VERIFYING = 2,
  VERIFIED = 3,
}
export enum enumStatusNotification {
  Read = 1,
  unRead = 0,
}
export enum enumIdCar {
  BMW = 1,
  LEXUS = 2,
  PORSCHE = 3,
  MG = 4,
  TOYOTA = 5,
  MERCEDES = 6,
  AUDI = 7,
  KIA = 8,
  MCLAREN = 9,
  FERRARI = 10,
  NISSAN = 11,
  Mitshubishi = 20,
  HYUNDAI = 12,
  MAZDA = 13,
}
export enum enumTypeTopCar {
  SELL = 1,
  RENT = 2,
}
export enum enumTypeOrder {
  BOUGHT = 2,
  INSTALLMENT = 1,
}
export enum enumLike {
  like = 1,
  unlike = 0,
}
export enum enumIsOrder {
  ordered = 1,
  noOrder = 0,
}
export type typeRange = {min: number; max: number}

export type DropDownItem = {
  label: string
  value: string
}

export enum loanStatus {
  Wait_for_approval = 1,
  Approving = 2,
  Canceled = 3,
  Disbursed = 4, // được giải ngân
  Completed = 5,
  Paying = 6, // ko co tren DB
}

export enum loanStatusColor {
  Wait_for_approval = '#FFB321', // 1
  Approving = '#FFB321', // 2
  Canceled = '#DE4B4B', // 3
  Disbursed = '#3FC58D', // 4
  Paying = '#DE4B4B', // 5
  Completed = '#3FC58D', // 6
}

export enum orderStatus {
  Wait_for_processing = 0,
  Processing = 1,
  Canceled = 2,
  Completed = 3,
}

export enum orderStatusColor {
  Wait_for_processing = '#FFB321',
  Processing = '#386BF6',
  Completed = '#3FC58D',
  Canceled = '#DE4B4B',
}
export enum enumStatusCodePush {
  UP_TO_DATE = 0,
  UPDATE_INSTALLED = 1,
  UPDATE_IGNORED = 2,
  UNKNOWN_ERROR = 3,
  SYNC_IN_PROGRESS = 4,
  CHECKING_FOR_UPDATE = 5,
  AWAITING_USER_ACTION = 6,
  DOWNLOADING_PACKAGE = 7,
  INSTALLING_UPDATE = 8,
}
