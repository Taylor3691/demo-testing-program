describe('Kịch bản Pass Assertion Luồng mua hàng đơn giản', () => {
  it('Đăng nhập -> Thêm sản phẩm -> Mở giỏ hàng -> Đăng xuất', () => {
    //Mở trang chủ
    cy.visit('http://localhost:5173');

    //Chuyển sang trang Đăng nhập & kiểm tra URL
    cy.get('header a[href="/login"]').click();
    cy.url().should('include', '/login');

    //Nhập email, password và bấm Sign In
    cy.get('[data-cy="email"]').type('test@eshop.com');
    cy.get('[data-cy="password"]').type('Test1234!');
    cy.contains('button', 'Sign In').click();

    //Kiểm tra Element hiển thị tên người dùng sau khi đăng nhập thành công
    cy.contains('a', 'Chào, Test User').should('be.visible');

    //Thêm sản phẩm đầu tiên vào giỏ hàng
    cy.contains('button', 'Thêm vào giỏ').click();

    //Mở trang Giỏ hàng 
    cy.get('header a[href="/cart"]').click();

    //Kiểm tra tiêu đề Giỏ hàng hiển thị
    cy.contains('h2', 'Giỏ Hàng').should('be.visible');

    //Bấm nút Đăng xuất (Thoát)
    cy.contains('button', 'Thoát').click();

  });
});