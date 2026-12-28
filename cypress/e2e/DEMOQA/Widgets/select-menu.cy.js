describe('Select Menu', () => {
  beforeEach(() => {
    cy.visit('https://demoqa.com/select-menu');
    cy.viewport(1920, 1080);
  });

  it('Validar Título da página', () => {
    cy.get('.text-center')
      .should('be.visible')
      .and('contain.text', 'Select Menu');
  });

  it('Selecionar opção no Select Value', () => {
    cy.get('#withOptGroup').click();
    cy.contains('[role="option"]', 'Group 1, option 1').click();
    cy.get('#withOptGroup').should('contain.text', 'Group 1, option 1');
  });

  it('Selecionar opção no Select One', () => {
    cy.get('#selectOne').click();
    cy.contains('[role="option"]', 'Dr.').click();
    cy.get('#selectOne').should('contain.text', 'Dr.');
  });

  it('Selecionar opção no Old Style Select Menu', () => {
    cy.get('#oldSelectMenu').select('Purple').should('have.value', '4');
  });

  it('Selecionar múltiplas opções no Multi Select DropDown', () => {
    cy.contains('p', 'Multiselect drop down').next().click();
    cy.contains('[role="option"]', 'Green').click();
    cy.contains('[role="option"]', 'Blue').click();

    cy.contains('p', 'Multiselect drop down')
      .parent()
      .should('contain.text', 'Green')
      .and('contain.text', 'Blue');
  });

  it('Selecionar múltiplas opções no Standard Multi Select', () => {
    cy.get('#cars').select(['Volvo', 'Saab']);
    cy.get('#cars').invoke('val').should('deep.equal', ['volvo', 'saab']);
  });
});