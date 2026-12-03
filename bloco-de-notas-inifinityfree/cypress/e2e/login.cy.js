/// <reference types="cypress" />

describe('Testes de Login', () => {

    beforeEach(() => {
      cy.visit('https://blocoroyale.infy.click/?r=entrar');
    });
  
    it('Deve realizar login com sucesso', () => {
  
      cy.get('[name="email"]')
        .type('raquel@teste.com');
  
      cy.get('[name="senha"]')
        .type('senhateste1');
  
      cy.get('.botao')
        .click();
  
      cy.get('.sessao > span')
        .should('be.visible');
  
    });
  
  });
  