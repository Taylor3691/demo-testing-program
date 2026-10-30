describe('Phần 3: Data-Driven Testing (Kiểm thử điều khiển bằng dữ liệu)', () => {
    // Đọc file dữ liệu users.json từ thư mục cypress/fixtures
    beforeEach(() => {
        cy.fixture('users.json').as('userData');
    });

    it('Thực thi Data-Driven Testing với nhiều bộ dữ liệu', function () {
        // Lặp qua từng bộ dữ liệu (row) trong file users.json
        this.userData.forEach((data) => {
            cy.log(`--------------------------------------------------`);
            cy.log(`Đang chạy: ${data.testName}`);


            cy.visit('http://localhost:5173');
            cy.get('header a[href="/login"]').click();


            if (data.email) {
                cy.get('[data-cy="email"]').clear().type(data.email);
            } else {
                cy.get('[data-cy="email"]').clear();
            }

            if (data.password) {
                cy.get('[data-cy="password"]').clear().type(data.password, { log: false });
            } else {
                cy.get('[data-cy="password"]').clear();
            }


            cy.contains('button', 'Sign In').click();


            if (data.expectedResult === 'PASS') {

                cy.url().should('eq', 'http://localhost:5173/');
                cy.contains('a', 'Chào, Test User').should('be.visible');


                cy.contains('button', 'Thêm vào giỏ').click();
                cy.get('header a[href="/cart"]').click();
                cy.url().should('include', '/cart');


                cy.contains('button', 'Thoát').click();

            } else if (data.expectedResult === 'FAIL') {

                cy.get('.bg-red-100')
                    .should('be.visible')
                    .and('contain.text', data.errorMessage);
                cy.url().should('include', '/login');

            } else if (data.expectedResult === 'FAIL_EMPTY') {
                cy.url().should('include', '/login');
            }
        });
    });
});