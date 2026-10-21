/// <reference types="cypress" />

// Nguồn dữ liệu: TC-REG-001.md. Không thay email ngẫu nhiên vì testcase yêu cầu
// đúng dữ liệu bên dưới và quy định email này chưa tồn tại ở precondition.
const testData = {
  name: 'Nguyễn Văn An',
  email: 'an.nguyen01@example.com',
  password: 'Abcdef1@',
};

describe('TC-REG-001 - Đăng ký tài khoản thành công', () => {
  it('đăng ký tài khoản và chuyển người dùng tới trang Đăng nhập', () => {
    cy.intercept('POST', 'http://localhost:3000/api/register').as('register');

    cy.visit('/register');

    // Selector được suy ra từ cấu trúc Register.jsx vì testcase không cung cấp
    // id/name/data-testid cho các ô nhập liệu.
    cy.contains('label', 'Họ Tên')
      .parent()
      .find('input')
      .should('be.visible')
      .type(testData.name);

    cy.contains('label', 'Email')
      .parent()
      .find('input')
      .should('be.visible')
      .type(testData.email);

    cy.contains('label', 'Mật khẩu')
      .parent()
      .find('input')
      .should('be.visible')
      .type(testData.password, { log: false });

    cy.contains('button[type="submit"]', /^Đăng Ký$/).click();

    // Nếu frontend chặn mật khẩu hợp lệ của testcase, dừng với thông báo rõ
    // thay vì chỉ timeout khi chờ request.
    cy.get('body').then(($body) => {
      const uiError = $body.find('.bg-red-100').first().text().trim();
      if (uiError) {
        throw new Error(`Form không gửi yêu cầu đăng ký. Lỗi UI: ${uiError}`);
      }
    });

    cy.wait('@register').then(({ request, response }) => {
      expect(request.body).to.deep.equal(testData);
      expect(response, 'phản hồi từ API đăng ký').to.exist;
      expect(response.statusCode).to.be.within(200, 299);
    });

    cy.location('pathname').should('eq', '/login');

    // Suy diễn có kiểm soát: testcase yêu cầu "kiểm tra tài khoản" nhưng không
    // nêu cách kiểm tra. Đăng nhập qua API bằng đúng dữ liệu vừa đăng ký là bằng
    // chứng trực tiếp rằng tài khoản đã được tạo và dùng được.
    cy.request({
      method: 'POST',
      url: 'http://localhost:3000/api/login',
      body: {
        email: testData.email,
        password: testData.password,
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('token').and.not.be.empty;
      expect(response.body.user).to.include({
        name: testData.name,
        email: testData.email,
      });
    });
  });
});
