describe('Sawag Labs - Compra E2E', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
    cy.viewport(1920, 1080);
  });

  it('Comprar produto - Finalizado com sucesso', () => {

    // Fazendo o Login:
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // Selecionando o produto e adicionando ao carrinho:
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-onesie"]').click();

    // Acessando o carrinho:
    cy.get('[data-test="shopping-cart-link"]').click();

    // Validando se os produtos estão no carrinho:
    cy.get('.inventory_item_name').should('contain.text', 'Sauce Labs Backpack');
    cy.get('.inventory_item_name').should('contain.text', 'Test.allTheThings() T-Shirt (Red)');
    cy.get('.inventory_item_name').should('contain.text', 'Sauce Labs Onesie');

    // Finalizando a compra:
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="firstName"]').type('João');
    cy.get('[data-test="lastName"]').type('Souza');
    cy.get('[data-test="postalCode"]').type('12345');
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="finish"]').click();

    // Validando se a compra foi finalizada com sucesso:
    cy.get('.complete-header').should('contain.text', 'Thank you for your order!');


    
  });














});