describe.skip('Droppable', () => {
  beforeEach(() => {
    cy.visit('https://demoqa.com/droppable');
    cy.viewport(1920, 1080);
  });

  // Função auxiliar para realizar o arraste
  const arrastarESoltar = (origem, destino) => {
    cy.get(origem).should('be.visible').then(($origem) => {
      cy.get(destino).should('be.visible').then(($destino) => {
        const origemRect = $origem[0].getBoundingClientRect();
        const destinoRect = $destino[0].getBoundingClientRect();

        const origemX = origemRect.left + origemRect.width / 2;
        const origemY = origemRect.top + origemRect.height / 2;

        const destinoX = destinoRect.left + destinoRect.width / 2;
        const destinoY = destinoRect.top + destinoRect.height / 2;

        cy.wrap($origem)
          .trigger('mousedown', {
            button: 0,
            which: 1,
            clientX: origemX,
            clientY: origemY,
            force: true
          });

        cy.get('body')
          .trigger('mousemove', {
            button: 0,
            which: 1,
            clientX: destinoX,
            clientY: destinoY,
            force: true
          });

        cy.get('body')
          .trigger('mouseup', {
            button: 0,
            which: 1,
            clientX: destinoX,
            clientY: destinoY,
            force: true
          });
      });
    });
  };

  it('Validar título da página', () => {
    cy.get('.text-center')
      .should('be.visible')
      .and('contain.text', 'Droppable');
  });

  describe('Simple', () => {
    it('Deve arrastar o elemento para a área de destino', () => {
      arrastarESoltar('#draggable', '#simpleDropContainer #droppable');

      cy.get('#simpleDropContainer #droppable')
        .should('contain.text', /drop here/i);
    });
  });

  describe('Accept', () => {
    it('Deve aceitar o elemento permitido', () => {
      arrastarESoltar(
        '#acceptable',
        '#acceptDropContainer #droppable'
      );

      cy.get('#acceptDropContainer #droppable')
        .should('contain.text', /dropped/i);
    });

    it('Não deve aceitar o elemento não permitido', () => {
      arrastarESoltar(
        '#notAcceptable',
        '#acceptDropContainer #droppable'
      );

      cy.get('#acceptDropContainer #droppable')
        .should('contain.text', /drop here/i);
    });
  });

  describe('Prevent Propagation', () => {
    it('Deve validar o comportamento do droppable interno não guloso', () => {
      arrastarESoltar(
        '#dragBox',
        '#notGreedyInnerDropBox'
      );

      cy.get('#notGreedyInnerDropBox')
        .should('be.visible');

      cy.get('#notGreedyDropBox')
        .should('be.visible');
    });

    it('Deve validar o comportamento do droppable interno guloso', () => {
      arrastarESoltar(
        '#dragBox',
        '#greedyDropBoxInner'
      );

      cy.get('#greedyDropBoxInner')
        .should('be.visible');

      cy.get('#greedyDropBox')
        .should('be.visible');
    });
  });

  describe('Revert Draggable', () => {
    it('Deve validar o elemento que retorna à posição inicial', () => {
      cy.get('#revertable')
        .should('be.visible')
        .then(($elemento) => {
          const posicaoInicial = $elemento[0].getBoundingClientRect();

          arrastarESoltar(
            '#revertable',
            '#revertableDropContainer #droppable'
          );

          cy.get('#revertable').should(($atual) => {
            const posicaoFinal = $atual[0].getBoundingClientRect();

            expect(posicaoFinal.left).to.be.closeTo(
              posicaoInicial.left,
              5
            );

            expect(posicaoFinal.top).to.be.closeTo(
              posicaoInicial.top,
              5
            );
          });
        });
    });
  });
});
