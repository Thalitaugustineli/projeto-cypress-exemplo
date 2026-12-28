const resizeBy = (selector, deltaX, deltaY) => {
  const handle = `${selector} .react-resizable-handle`;

  cy.get(handle)
    .should('be.visible')
    .then(($handle) => {
      const rect = $handle[0].getBoundingClientRect();
      const x = Math.round(rect.left + rect.width / 2);
      const y = Math.round(rect.top + rect.height / 2);
      const targetX = x + deltaX;
      const targetY = y + deltaY;

      cy.get(handle).realMouseDown({ position: 'center' });
      cy.get('body')
        .realMouseMove(targetX, targetY, { keepMouseDownButton: 'left' })
        .realMouseUp({ x: targetX, y: targetY });
    });
};

const expectSize = (selector, width, height) => {
  cy.get(selector).should(($box) => {
    const rect = $box[0].getBoundingClientRect();
    expect(rect.width).to.be.closeTo(width, 2);
    expect(rect.height).to.be.closeTo(height, 2);
  });
};

describe('Resizable', () => {
  beforeEach(() => {
    cy.visit('https://demoqa.com/resizable');
    cy.viewport(1920, 1080);
  });

  it('Validar título e tamanho inicial das caixas', () => {
    cy.get('.text-center')
      .should('be.visible')
      .and('contain.text', 'Resizable');

    expectSize('#resizableBoxWithRestriction', 200, 200);
    expectSize('#resizable', 200, 200);
  });

  it('Respeitar os tamanhos mínimo e máximo da caixa restrita', () => {
    const box = '#resizableBoxWithRestriction';

    resizeBy(box, 100, 50);
    expectSize(box, 300, 250);

    resizeBy(box, 1000, 1000);
    expectSize(box, 500, 300);

    resizeBy(box, -1000, -1000);
    expectSize(box, 150, 150);
  });

  it('Redimensionar livremente a caixa sem restrições', () => {
    const box = '#resizable';

    resizeBy(box, 350, 150);
    cy.get(box).should(($box) => {
      const rect = $box[0].getBoundingClientRect();
      expect(rect.width).to.be.greaterThan(500);
      expect(rect.height).to.be.greaterThan(300);
    });
  });
});
