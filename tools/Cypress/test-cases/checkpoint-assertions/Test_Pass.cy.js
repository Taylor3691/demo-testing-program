describe('Luồng mua hàng EShop (Đơn giản)', () => {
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

    //Kiểm tra đã đăng nhập thành công (Về trang chủ và hiện tên người dùng)
    cy.url().should('eq', 'http://localhost:5173/');
    cy.contains('a', 'Chào, Test User').should('be.visible');

    //Thêm sản phẩm đầu tiên vào giỏ hàng
    cy.contains('button', 'Thêm vào giỏ').click();

    //Mở trang Giỏ hàng & kiểm tra URL + Tiêu đề giỏ hàng
    cy.get('header a[href="/cart"]').click();
    cy.url().should('include', '/cart');
    cy.contains('h2', 'Giỏ Hàng').should('be.visible');

    //Bấm nút Đăng xuất (Thoát) & kiểm tra đã đăng xuất
    cy.contains('button', 'Thoát').click();
    cy.get('header a[href="/login"]').should('be.visible'); // Nút Login hiện lại
    cy.contains('a', 'Chào, Test User').should('not.exist'); // Tên người dùng biến mất
  });
});