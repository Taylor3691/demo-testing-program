// Bản kiểm tra bổ sung cho luồng đã ghi trong checkout-record.cy.js.
// Chạy riêng spec này trên backend seed sạch: BIGBUY chỉ có một lượt/user.

const WEB_URL = 'http://localhost:5173';
const PRODUCTS = [
  { name: 'Tai nghe AirPods Pro 2', price: 6000000, quantity: 1 },
  { name: 'Bàn phím cơ Keychron Q1', price: 4000000, quantity: 1 },
];
const CART_TOTAL = PRODUCTS.reduce(
  (total, product) => total + product.price * product.quantity,
  0,
);
const DISCOUNT = 50000;
const FINAL_TOTAL = CART_TOTAL - DISCOUNT;

function vnd(value) {
  return Number(String(value).replace(/[^0-9]/g, ''));
}

function money(value) {
  return `${Number(value).toLocaleString('vi-VN')} ₫`;
}

describe('Complex Flow - Checkout với checkpoints', () => {
  it('đối chiếu FR-02, FR-07, FR-08 và FR-09 từ đăng nhập đến đơn hàng', () => {
    const failures = [];
    let orderId;

    // Ghi kết quả ngắn gọn, rồi mới báo Fail ở cuối để kiểm tra hết luồng.
    // Lỗi gọi API hoặc không tìm thấy phần tử vẫn dừng test tại bước xảy ra.
    function checkpoint(label, expected, actual, passed) {
      if (passed) {
        cy.log(`PASS | ${label} | ${actual}`);
        return;
      }

      const detail = `${label} | Mong đợi: ${expected} | Thực tế: ${actual}`;
      failures.push(detail);
      cy.log(`FAIL AUT | ${detail}`);
    }

    cy.intercept('POST', '**/api/login').as('login');
    cy.intercept('GET', '**/api/products*').as('products');

    // Mở giỏ trên context Cypress sạch để xác nhận precondition trước đăng nhập.
    cy.visit(`${WEB_URL}/cart`);
    cy.contains('h2', 'Giỏ hàng của bạn đang trống').should('be.visible');
    cy.get('header a[href="/login"]').click();
    cy.location('pathname').should('eq', '/login');
    cy.get('[data-cy="email"]').type('test@eshop.com');
    cy.get('[data-cy="password"]').type('Test1234!', { log: false });
    cy.contains('button', 'Sign In').click();
    cy.wait('@login').its('response.statusCode').should('eq', 200);
    cy.location('pathname').should('eq', '/');
    cy.get('header a[href="/profile"]')
      .should('be.visible')
      .and('contain.text', 'Chào, Test User');
    cy.log('PASS | FR-02: đăng nhập và điều hướng');

    cy.wait('@products').its('response.statusCode').should('eq', 200);
    for (const product of PRODUCTS) {
      cy.contains('.grid > div', product.name)
        .should('be.visible')
        .within(() => cy.contains('button', 'Thêm vào giỏ').click());
    }

    cy.get('header a[href="/cart"]').click();
    cy.location('pathname').should('eq', '/cart');
    cy.get('main table tbody tr').then(($rows) => {
      const rows = Array.from($rows);
      checkpoint('FR-07: số dòng trong giỏ', '2 dòng', `${rows.length} dòng`, rows.length === 2);
      for (const product of PRODUCTS) {
        const row = rows.find((item) =>
          item.cells[0]?.textContent.trim() === product.name,
        );
        const unitPrice = row ? vnd(row.cells[1].textContent) : null;
        const quantity = row ? Number(row.cells[2].textContent.trim()) : null;
        const lineTotal = row ? vnd(row.cells[3].textContent) : null;
        const actual = row
          ? `giá ${money(unitPrice)}, số lượng ${quantity}, thành tiền ${money(lineTotal)}`
          : 'không tìm thấy sản phẩm này trong giỏ';
        checkpoint(
          `FR-07: ${product.name}`,
          `giá ${money(product.price)}, số lượng ${product.quantity}, thành tiền ${money(product.price * product.quantity)}`,
          actual,
          !!row && unitPrice === product.price && quantity === product.quantity
          && lineTotal === product.price * product.quantity,
        );
      }
    });
    cy.contains('Tổng tạm tính:').then(($total) => {
      const actual = vnd($total.find('span').text());
      checkpoint('FR-07: tổng tiền giỏ', money(CART_TOTAL), money(actual), actual === CART_TOTAL);
    });
    cy.screenshot('checkout-01-cart');

    cy.contains('button', 'Tiến hành thanh toán').click();
    cy.location('pathname').should('eq', '/checkout');
    cy.contains('h2', 'Xác Nhận Đơn Hàng').should('be.visible');
    cy.get('main ul li').then(($items) => {
      const lines = Array.from($items, (item) => item.textContent);
      const matched = lines.length === PRODUCTS.length && PRODUCTS.every((product) => {
        const line = lines.find((item) => item.includes(product.name));
        return !!line && line.includes(`x ${product.quantity}`)
          && vnd(line.split('—')[1]) === product.price * product.quantity;
      });
      checkpoint(
        'FR-08: sản phẩm ở trang thanh toán',
        'AirPods x 1 = 6.000.000 ₫; Keychron x 1 = 4.000.000 ₫',
        lines.length ? lines.map((line) => line.trim()).join('; ') : 'không có sản phẩm',
        matched,
      );
    });
    cy.get('main input[type="number"]').then(($input) => {
      const input = $input[0];
      const actualTotal = Number(input.value);
      const locked = input.disabled || input.readOnly;
      checkpoint('FR-08: tổng tiền trước giảm giá', money(CART_TOTAL), money(actualTotal), actualTotal === CART_TOTAL);
      checkpoint(
        'FR-08: không được sửa trực tiếp tổng tiền',
        'ô tổng tiền bị khóa, không nhập sửa được',
        locked ? 'ô tổng tiền đã bị khóa' : 'ô tổng tiền vẫn nhập sửa được',
        locked,
      );
    });
    cy.screenshot('checkout-02-total-input');

    cy.intercept('POST', '**/api/apply-coupon').as('coupon');
    cy.get('input[placeholder="Nhập mã giảm giá..."]').type('BIGBUY');
    cy.contains('button', 'Áp dụng').click();
    cy.wait('@coupon').then(({ response }) => {
      if (!response) {
        throw new Error('Không nhận được phản hồi khi áp dụng mã BIGBUY. Kiểm tra kết nối tới backend.');
      }
      if (response.statusCode !== 200) {
        throw new Error(`Không áp dụng được mã BIGBUY (HTTP ${response.statusCode}). Kiểm tra lượt dùng mã và dữ liệu backend trước khi chạy lại.`);
      }
      const discount = Number(response.body.discount_amount);
      const final = Number(response.body.final_amount);
      checkpoint(
        'FR-09: kết quả áp dụng BIGBUY từ API',
        `giảm ${money(DISCOUNT)}, còn ${money(FINAL_TOTAL)}`,
        `giảm ${money(discount)}, còn ${money(final)}`,
        discount === DISCOUNT && final === FINAL_TOTAL,
      );
    });
    cy.contains('Tiết kiệm:').find('strong').then(($amount) => {
      const actual = vnd($amount.text());
      checkpoint('FR-09: tiền giảm trên màn hình', money(DISCOUNT), money(actual), actual === DISCOUNT);
    });
    cy.contains('Thành tiền:').find('strong').then(($amount) => {
      const actual = vnd($amount.text());
      checkpoint('FR-09: thành tiền sau giảm', money(FINAL_TOTAL), money(actual), actual === FINAL_TOTAL);
    });
    cy.contains('Tổng thanh toán:').then(($amount) => {
      const actual = vnd($amount.text());
      checkpoint('FR-09: tổng thanh toán', money(FINAL_TOTAL), money(actual), actual === FINAL_TOTAL);
    });
    cy.screenshot('checkout-03-coupon');

    cy.intercept('POST', '**/api/checkout').as('checkout');
    cy.intercept('POST', '**/api/coupon-usage').as('couponUsage');
    cy.contains('button', 'Xác Nhận Thanh Toán').click();
    cy.wait('@checkout').then(({ response }) => {
      if (!response) {
        throw new Error('Không nhận được phản hồi khi thanh toán. Kiểm tra kết nối tới backend.');
      }
      if (response.statusCode !== 200) {
        throw new Error(`Thanh toán chưa thành công (HTTP ${response.statusCode}). Kiểm tra phản hồi của backend.`);
      }
      orderId = Number(response.body.orderId);
      if (!Number.isInteger(orderId) || orderId <= 0) {
        throw new Error('Thanh toán đã phản hồi nhưng không có mã đơn hợp lệ để đối chiếu trong hồ sơ.');
      }
      cy.log(`Đơn vừa tạo: #${orderId}`);
    });
    cy.wait('@couponUsage').its('response.statusCode').should('eq', 200);
    cy.contains('h2', 'Thanh toán thành công!').should('be.visible');

    cy.intercept('GET', '**/api/orders/my-orders').as('orders');
    cy.get('header a[href="/profile"]').click();
    cy.location('pathname').should('eq', '/profile');
    cy.wait('@orders').its('response.statusCode').should('eq', 200);
    cy.get('main table tbody tr').should('have.length.at.least', 1).then(($rows) => {
      const row = Array.from($rows).find((item) =>
        item.cells[0]?.textContent.trim() === `#${orderId}`,
      );
      const total = row ? vnd(row.cells[2].textContent) : null;
      const status = row ? row.cells[3].textContent.trim() : null;
      checkpoint(
        `FR-08: đơn #${orderId} trong hồ sơ`,
        `${money(FINAL_TOTAL)}, trạng thái Chờ xác nhận`,
        row ? `${money(total)}, trạng thái ${status}` : 'không tìm thấy đơn vừa tạo',
        !!row && total === FINAL_TOTAL && status.includes('Chờ xác nhận'),
      );
    });
    cy.screenshot('checkout-04-order');

    // Điều hướng trong React Router; không reload 
    cy.get('header a[href="/cart"]').click();
    cy.location('pathname').should('eq', '/cart');
    cy.get('main').then(($main) => {
      const empty = $main.text().includes('Giỏ hàng của bạn đang trống');
      const rows = Array.from($main.find('table tbody tr'));
      const names = rows.map((row) => row.cells[0]?.textContent.trim()).filter(Boolean);
      checkpoint(
        'FR-08: giỏ hàng sau thanh toán',
        'giỏ trống',
        empty ? 'giỏ trống' : `còn ${rows.length} sản phẩm: ${names.join(', ') || 'không đọc được tên'}`,
        empty,
      );
    });
    cy.screenshot('checkout-05-cart-after-payment');

    // Một kết quả Fail cuối cùng vẫn giữ đầy đủ các checkpoint trước đó trong log.
    cy.then(() => {
      if (failures.length) {
        throw new Error(`Có ${failures.length} điểm chưa đúng yêu cầu:\n- ${failures.join('\n- ')}`);
      }
    });
  });
});
