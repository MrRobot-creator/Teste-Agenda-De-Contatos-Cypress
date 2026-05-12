Cypress.Commands.add('adicionarContato', (nome, telefone, email) => {
    cy.contains('button', /adicionar/i).click();
    cy.get('input[name="name"]').type(nome);
    // ... etc
  });