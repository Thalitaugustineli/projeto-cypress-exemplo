describe('Dragabble', () => {
  beforeEach(() => {
    cy.viewport(1280, 720);
    cy.visit('https://demoqa.com/dragabble');
  });

  it('Validar título e controles da página', () => {
    cy.get('.text-center')
      .should('be.visible')
      .and('contain.text', 'Dragabble');

    cy.get('#dragBox').should('be.visible');

    cy.get('#draggableExample-tab-axisRestriction').click();
    cy.get('#restrictedX').should('be.visible');
    cy.get('#restrictedY').should('be.visible');

    cy.get('#draggableExample-tab-containerRestriction').click();
    cy.get('#containmentWrapper .draggable').should('be.visible');

    cy.get('#draggableExample-tab-cursorStyle').click();
    cy.get('#cursorCenter').should('be.visible');
    cy.get('#cursorTopLeft').should('be.visible');
    cy.get('#cursorBottom').should('be.visible');
  });

  // Os widgets do DemoQA não respondem aos eventos de mouse do Cypress no Chrome ou Electron.
  it.skip('Validar drag simples');
  it.skip('Validar drag restrito ao eixo X');
  it.skip('Validar drag restrito ao eixo Y');
  it.skip('Validar drag restrito ao container');
  it.skip('Validar drag com estilos de cursor');
});