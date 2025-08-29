const host = 'https://api.bankcs.smiletech.vn:8443'
// const host = 'https://a5ed-123-24-143-220.ngrok-free.app'
export default {
  host,
  //Auth
  register: '/users/register',
  checkOTP: '/users/check-otp',
  getOTP: '/users/send-verification-email',
  updateUser: '/users/',
  getMyProfile: '/users/get/my-profile',
  forgetPassword: '/users/forgot-pass',
  login: '/users/login',
  loginGG: '/users/login-with-google',
  loginApple: '/users/login-with-apple',
  refreshToken: '/users/refresh-token',
  changePassword: '/users/change-password',
  addInfo: '/users/add_infor/',
  verifyOTPLogin: '/users/verify-otp',
  destroy: '/user_device/delete/',
  users: '/users/',
  authenticate: '/users/authenticate/user',
  delete: '/users/delete/user',

  //city
  getAllCity: '/address/province',
  //district
  getDistrict: '/address/district',

  //wards
  getWards: '/address/ward',

  //noti
  readAll: '/noti/read/all',
  readNotification: '/noti/read/',

  //chat
  createChat: '/chat_room/create_private',
  getMessInRoom: '/message/get-messages',
  remove: '/chat_room/delete/',
  toggleNotificationChat: '/chat_room/is_notification/',
  getInfoChat: '/chat_room/',
  //local
  getLocal: '/location/get-all',
  //product
  getAllProduct: '/product/get_product/all_paging',
  getAllFirm: '/category',
  detailProduct: '/product/product_detail/',
  likeProduct: '/like',
  getAllListLike: '/like/list_car',
  //order
  createOrder: '/order',
  getHistoryOrder: '/order/my_order',
  cancelOrder: '/order/delete_order/',
  detailOrder: '/order/order_detail/',

  //point
  getMyPoint: '/point/my_point_credit',
  getHistoryPoint: '/point',

  //banner
  getAllBanner: '/banner',

  // loan_application
  createLoanInformation: '/loan_information',
  cancelLoanInformation: '/loan_application/cancer_loan_application/',
  getInterestRate: '/loan_information/interest_rate',

  // borrower_information
  createBorrowerInformation: '/borrower_information',

  // address
  createAddress: '/address',

  // upload image
  createImageUrls: '/uploads/array-minio',
  // createImageUrl: '/uploads/single-minio',
  // createImageUrls: '/uploads/upload-array',
  createImageUrl: '/uploads/upload-single',

  //Bank
  getNearestBank: '/bank_branch/location/nearest',
  getAllBankBranch: '/bank_branch/all_paging',
  getAllBank: '/bank',

  // history loan
  historyLoans: '/loan_application/my_loan_application',
  detailLoan: '/loan_application/get_by_id/',

  // support
  getAllQuestions: '/question',
  getDetailQuestions: '/question/',
  getAllTopic: '/category?type=2',
  likeAnswer: '/like',
  dislikeAnswer: '/unlike',
  sendRequest: '/question',

  //becomeInvest
  createInvestors: '/investors',
  getInvenstors: '/investors/my',
  updateInvestors: '/investors/',

  // loan invest
  fundsByInvestor: '/funds/funds-investors',
  fundsByUser: '/funds/funds-user',
  detailsFunds: '/funds/',
}
