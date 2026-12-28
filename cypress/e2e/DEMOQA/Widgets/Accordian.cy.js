describe('Accordian', () => {

  // Localiza uma pergunta pelo texto
  const pergunta = (texto) => {
    return cy.contains('button.accordion-button', texto);
  };

  // Localiza o conteúdo pertencente à pergunta
  const conteudo = (texto) => {
    return pergunta(texto)
      .closest('.accordion-item') // seletor para o item do acordeão
      .find('.accordion-collapse'); // seletor para o conteúdo do acordeão
  };

  beforeEach(() => {
    cy.viewport(1920, 1080);
    cy.visit('https://demoqa.com/accordian');
  });

  it('Validar título da página', () => {
    cy.get('.text-center')
      .should('be.visible')
      .and('contain.text', 'Accordian');
  });

  it('Primeira pergunta sempre aberta e toggle funcionando', () => {

    // Valida que a primeira pergunta começa aberta
    pergunta('What is Lorem Ipsum?')
      .should('be.visible')
      .and('have.attr', 'aria-expanded', 'true');

    conteudo('What is Lorem Ipsum?')
      .should('be.visible');

    // Fecha a primeira seção
    pergunta('What is Lorem Ipsum?').click();

    pergunta('What is Lorem Ipsum?')
      .should('have.attr', 'aria-expanded', 'false');

    conteudo('What is Lorem Ipsum?')
      .should('not.be.visible');

    // Reabre a primeira seção
    pergunta('What is Lorem Ipsum?').click();

    conteudo('What is Lorem Ipsum?')
      .should('be.visible');
  });

  it('Abrir e fechar perguntas individualmente', () => {

    // Fecha a primeira pergunta
    pergunta('What is Lorem Ipsum?').click();

    conteudo('What is Lorem Ipsum?')
      .should('not.be.visible');

    // Abre e fecha a segunda pergunta
    pergunta('Where does it come from?').click();

    conteudo('Where does it come from?')
      .should('be.visible');

    pergunta('Where does it come from?').click();

    conteudo('Where does it come from?')
      .should('not.be.visible');

    // Abre e fecha a terceira pergunta
    pergunta('Why do we use it?').click();

    conteudo('Why do we use it?')
      .should('be.visible');

    pergunta('Why do we use it?').click();

    conteudo('Why do we use it?')
      .should('not.be.visible');
  });

  it('Agrupamento de perguntas - Exemplos', () => {

    // A primeira pergunta começa aberta
    conteudo('What is Lorem Ipsum?')
      .should('be.visible');

    // Fecha a primeira pergunta
    pergunta('What is Lorem Ipsum?').click();

    conteudo('What is Lorem Ipsum?')
      .should('not.be.visible');

    // Percorre as demais perguntas
    const perguntas = [
      'Where does it come from?',
      'Why do we use it?'
    ];

    perguntas.forEach((texto) => {

      // Abre a pergunta
      pergunta(texto).click();

      conteudo(texto)
        .should('be.visible');

      // Fecha a pergunta
      pergunta(texto).click();

      conteudo(texto)
        .should('not.be.visible');
    });
  });

  it('Valida que apenas uma seção pode estar aberta por vez', () => {

    // Abre a segunda pergunta
    pergunta('Where does it come from?').click();

    conteudo('Where does it come from?')
      .should('be.visible');

    // Abre a terceira pergunta
    pergunta('Why do we use it?').click();

    conteudo('Why do we use it?')
      .should('be.visible');

    // Valida que a segunda foi fechada automaticamente
    conteudo('Where does it come from?')
      .should('not.be.visible');
  });

});