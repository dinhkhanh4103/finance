import PushNotificationIOS from '@react-native-community/push-notification-ios'
import PushNotification from 'react-native-push-notification'
import {Platform} from 'react-native'

export default class AppStore {
  static mAppStore: AppStore | null = null

  static getInstance() {
    if (AppStore.mAppStore == null) {
      AppStore.mAppStore = new AppStore()
    }
    return this.mAppStore
  }

  constructor() {
    // Phải đặt ngoài bất kỳ vòng đời thành phần nào (như `componentDidMount`).
    PushNotification.configure({
      // (tùy chọn) Được gọi khi Token được tạo (iOS và Android)
      onRegister: function () {
        //
      },

      // (bắt buộc) Được gọi khi có thông báo từ xa được nhận hoặc mở, hoặc thông báo cục bộ được mở
      onNotification: function (notification) {
        // Xử lý thông báo

        // (bắt buộc) Được gọi khi có thông báo từ xa được nhận hoặc mở, hoặc thông báo cục bộ được mở
        notification.finish(PushNotificationIOS.FetchResult.NoData)
      },

      // (tùy chọn) Được gọi khi Hành động Đã đăng ký được nhấn và invokeApp là false, nếu true onNotification sẽ được gọi (Android)
      onAction: function () {
        // Xử lý hành động
      },

      // (tùy chọn) Được gọi khi người dùng không đăng ký nhận thông báo từ xa. Thường xảy ra khi APNS gặp sự cố hoặc thiết bị là máy mô phỏng. (iOS)
      onRegistrationError: function (err) {
        console.error(err.message, err)
      },

      // CHỈ IOS (tùy chọn): mặc định: all - Quyền đăng ký.
      permissions: {
        alert: true,
        badge: true,
        sound: true,
      },

      // Có nên hiển thị thông báo ban đầu tự động không
      // mặc định: true
      popInitialNotification: true,

      /**
       * (tùy chọn) mặc định: true
       * - Chỉ định xem có nên yêu cầu quyền (ios) và token (android và ios) hay không,
       * - nếu không, bạn phải gọi PushNotificationsHandler.requestPermissions() sau này
       * - nếu bạn không sử dụng thông báo từ xa hoặc không cài đặt Firebase, hãy sử dụng điều này:
       *     requestPermissions: Platform.OS === 'ios'
       */
      requestPermissions: Platform.OS === 'ios',
    })
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  testPushNotify = (channelId = 'channel-id', notify: any) => {
    PushNotification.localNotification({
      channelId: channelId,
      ticker: 'Mã Ticker Thông Báo Của Tôi', // (tùy chọn)
      showWhen: true, // (tùy chọn) mặc định: true
      autoCancel: true, // (tùy chọn) mặc định: true
      largeIcon: 'ic_launcher', // (tùy chọn) mặc định: "ic_launcher". Sử dụng "" để không có biểu tượng lớn.
      largeIconUrl: 'https://www.example.tld/picture.jpg', // (tùy chọn) mặc định: undefined
      smallIcon: 'ic_notification', // (tùy chọn) mặc định: "ic_notification" với phfallback cho "ic_launcher". Sử dụng "" cho biểu tượng nhỏ mặc định.
      bigText:
        'Nếu true, thông báo sẽ không hiển thị khi ứng dụng đang ở chế độ nền (hữu ích để đồng bộ hóa với cách thông báo iOS xuất hiện)', // (tùy chọn) mặc định: thuộc tính "message"
      subText: 'Đây là một SubText', // (tùy chọn) mặc định: không có
      bigPictureUrl: 'https://www.example.tld/picture.jpg', // (tùy chọn) mặc định: undefined
      bigLargeIcon: 'ic_launcher', // (tùy chọn) mặc định: undefined
      bigLargeIconUrl: 'https://www.example.tld/bigicon.jpg', // (tùy chọn) mặc định: undefined
      color: 'red', // (tùy chọn) mặc định: màu hệ thống
      vibrate: true, // (tùy chọn) mặc định: true
      vibration: 300, // thời gian rung trong milliseconds, bị bỏ qua nếu vibrate=false, mặc định: 1000
      tag: 'some_tag', // (tùy chọn) thêm tag vào tin nhắn
      group: 'group', // (tùy chọn) thêm nhóm vào tin nhắn
      groupSummary: false, // (tùy chọn) đặt thông báo này là tổng kết nhóm cho một nhóm thông báo, mặc định: false
      ongoing: false, // (tùy chọn) đặt xem đây là thông báo "đang tiếp diễn" hay không
      priority: 'high', // (tùy chọn) đặt ưu tiên thông báo, mặc định: high
      visibility: 'private', // (tùy chọn) đặt khả năng nhìn thấy thông báo, mặc định: private
      ignoreInForeground: false, // (tùy chọn) nếu true, thông báo sẽ không hiển thị khi ứng dụng đang ở trạng thái hoạt động (hữu ích cho việc tương thích với cách thông báo iOS xuất hiện). nên được sử dụng kết hợp với cài đặt `com.dieam.reactnativepushnotification.notification_foreground`
      shortcutId: 'shortcut-id', // (tùy chọn) Nếu thông báo này trùng lặp với một phím tắt của Trình khởi động ứng dụng, đặt id của phím tắt, trong trường hợp Trình khởi động ứng dụng muốn ẩn phím tắt, mặc định không xác định
      onlyAlertOnce: false, // (tùy chọn) cảnh báo sẽ mở chỉ một lần với âm thanh và thông báo, mặc định: false

      when: null, // (tùy chọn) Thêm một dấu thời gian (giá trị thời gian Unix dưới dạng mili giây) liên quan đến thông báo (thường là thời gian sự kiện diễn ra). Đối với ứng dụng dành cho Build.VERSION_CODES.N và cao hơn, thời gian này không được hiển thị nữa theo mặc định và phải được chọn bằng cách sử dụng `showWhen`, mặc định: null.
      usesChronometer: false, // (tùy chọn) Hiển thị trường `when` dưới dạng đồng hồ bấm giờ. Thay vì hiển thị `when` như một dấu thời gian, thông báo sẽ hiển thị một hiển thị tự động cập nhật của phút và giây kể từ khi. Hữu ích khi hiển thị thời gian đã trôi qua (như cuộc gọi điện thoại đang tiếp diễn), mặc định: false.
      timeoutAfter: null, // (tùy chọn) Xác định một khoảng thời gian tính bằng mili giây sau khi thông báo này nên bị hủy, nếu nó chưa được hủy, mặc định: null

      messageId: 'google:message_id', // (tùy chọn) được thêm làm `message_id` vào các intent extras để khi mở thông báo đẩy có thể tìm dữ liệu được lưu trữ bởi mô-đun @react-native-firebase/messaging.

      invokeApp: true, // (tùy chọn) Bật cho phép nhấp vào hành động để đưa ứng dụng trở lại phía trước hoặc ở lại nền, mặc định: true

      /* Chỉ có tính năng trên iOS */
      category: '', // (tùy chọn) mặc định: chuỗi rỗng
      // subtitle: 'Tiêu đề con của thông báo của tôi', // (tùy chọn) tiêu đề nhỏ hơn dưới tiêu đề thông báo

      /* Tính năng trên cả iOS và Android */
      id: 0, // (tùy chọn) Số nguyên 32 bit duy nhất hợp lệ được chỉ định dưới dạng chuỗi. mặc định: ID duy nhất được tạo tự động
      title: notify?.title, // (tùy chọn)
      message: notify?.message, // (bắt buộc)
      picture: 'https://www.example.tld/picture.jpg', // (tùy chọn) Hiển thị hình ảnh trong thông báo, bí danh của `bigPictureUrl` cho Android. mặc định: undefined
      userInfo: {}, // (tùy chọn) mặc định: {} (sử dụng null sẽ gây ra lỗi giá trị JSON '<null>')
      playSound: true, // (tùy chọn) mặc định: true
      soundName: 'android.resource://com.demoble/raw/coi_canh_bao', // (tùy chọn) Âm thanh để phát khi thông báo được hiển thị. Giá trị của 'default' chơi âm thanh mặc định. Nó có thể được đặt thành âm thanh tùy chỉnh như 'android.resource://com.xyz/raw/my_sound'. Nó sẽ tìm tệp âm thanh 'my_sound' trong thư mục 'res/raw' và phát nó. mặc định: 'default' (âm thanh mặc định được phát)
    })
  }
}
