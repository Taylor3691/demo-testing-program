describe('Kịch bản FAIL CÓ CHỦ ĐÍCH - Demo bắt lỗi Cypress', () => {
    it('Báo lỗi FAIL do Expected URL không khớp với Actual URL', () => {
        //Mở trang chủ
        cy.visit('http://localhost:5173');

        //Chuyển sang trang Đăng nhập
        cy.get('header a[href="/login"]').click();

        //Nhập email, password và bấm nút Sign In
        cy.get('[data-cy="email"]').type('test@eshop.com');
        cy.get('[data-cy="password"]').type('Test1234!');
        cy.contains('button', 'Sign In').click();

        //Thêm sản phẩm vào giỏ hàng
        cy.contains('button', 'Thêm vào giỏ').click();

        //Bấm mở trang Giỏ hàng
        cy.get('header a[href="/cart"]').click();

        // Thực tế trang web chuyển hướng sang URL là: "/cart"
        // Nhưng ta cố tình bắt Cypress kiểm tra sailà: "/inventory.html"
        cy.log('Đang kiểm tra cố ý sai Expected URL...');
        cy.url().should('include', '/inventory.html');
    });
});