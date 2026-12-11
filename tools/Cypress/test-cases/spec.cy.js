describe('template spec', () => {
  it('passes', () => {
    cy.visit('localhost:5173')
    cy.get('#root a[href="/login"]').click();
    cy.get('[data-cy="email"]').click();
    cy.get('[data-cy="email"]').type('test@eshop.com');
    cy.get('[data-cy="password"]').click();
    cy.get('[data-cy="password"]').type('Test1234!');
    cy.get('#root button.w-full').click();
    cy.get('#root div:nth-child(1) > div.mt-auto > button.rounded').click();
    cy.get('#root a[href="/cart"]').click();
    cy.get('#root a.text-yellow-300 span').click();
    cy.get('#root button.bg-red-500').click();
  })
})