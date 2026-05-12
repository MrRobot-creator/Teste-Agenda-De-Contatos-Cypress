/// <reference types='cypress' />

describe("Teste para a agenda de contatos", () => {
    beforeEach(() => {
      cy.visit("https://ebac-agenda-contatos-tan.vercel.app");
    });

    it("Deve incluir informações no formulário", () => {
      cy.get('input[type="text"]').type("Mathues Nobre");
      cy.get('input[type="email"]').type("matheusnsenado6@gmail.com");
      cy.get('input[type="tel"]').type("91984560424"); 
      cy.contains("Adicionar").click();
      cy.screenshot("teste-incluir"); 
    });

    it("Deve alterar a informação da lista", () => {
      cy.get(":nth-child(2) > .sc-gueYoa > .edit").click();
      cy.get('input[type="text"]').clear().type("Verônica Isabely"); 
      cy.get('input[type="email"]').clear().type("veronicaisabely@gmail.com"); 
      cy.get('input[type="tel"]').clear().type("9199246780"); 
      cy.get(".alterar").click(); 
      cy.screenshot("teste-editar"); 
    });

    it("Deve remover um contato da lista", () => {
      cy.get(":nth-child(3) > .sc-gueYoa > .delete").click(); 
      cy.screenshot("teste-remover"); 
    });
  });