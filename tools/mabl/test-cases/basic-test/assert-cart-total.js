/**
 * mabl Custom JavaScript Step: Assert Cart Details
 * Được sử dụng bên trong mabl Trainer để thực hiện xác thực phức tạp trên bảng giỏ hàng.
 *
 * @param {object} mablInputs - Các biến đầu vào từ mabl test run
 * @param {function} callback - Hàm callback báo kết quả cho mabl runner
 */
function mablJavaScriptStep(mablInputs, callback) {
  try {
    // 1. Kiểm tra bảng giỏ hàng
    const rows = document.querySelectorAll('table tbody tr');
    if (rows.length === 0) {
      throw new Error('Giỏ hàng trống hoặc không tìm thấy thẻ tbody tr!');
    }

    // 2. Tìm giá trị tổng tiền
    const bodyText = document.body.innerText;
    const hasTotal = bodyText.includes('Tổng cộng') || bodyText.includes('VND') || bodyText.includes('₫');

    if (!hasTotal) {
      throw new Error('Không tìm thấy thông tin tổng tiền giỏ hàng!');
    }

    console.log(`[mabl JS Assertion] Kiểm tra giỏ hàng thành công: Tìm thấy ${rows.length} dòng sản phẩm.`);
    callback(true);
  } catch (error) {
    console.error(`[mabl JS Assertion Failed]: ${error.message}`);
    callback(false);
  }
}

