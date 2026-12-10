describe('Complex Flow - End-to-End Checkout', () => {
    it('Đăng nhập - Thêm sản phẩm vào giỏ hàng - Tiến hành thanh toán', () => {
        cy.visit('localhost:5173')
        cy.get('#root a[href="/login"]').click();
        cy.get('[data-cy="email"]').click();
        cy.get('[data-cy="email"]').type('test@eshop.com');
        cy.get('[data-cy="password"]').click();
        cy.get('[data-cy="password"]').click();
        cy.get('[data-cy="password"]').type('Test1234!');
        cy.get('#root button.w-full').click();
        cy.get('#root div:nth-child(4) div.mt-auto button.rounded').click();
        cy.get('#root div:nth-child(5) button.rounded').click();
        cy.get('#root a[href="/cart"]').click();
        cy.get('#root button.text-white').click();
        cy.get('#root input.uppercase').click();
        cy.get('#root input.uppercase').type('BIGBUY');
        cy.get('#root button.bg-orange-500').click();
        cy.get('#root button.w-full').click();
        cy.get('#root span').click();
        cy.get('#root a[href="/cart"]').click();
    });
});
