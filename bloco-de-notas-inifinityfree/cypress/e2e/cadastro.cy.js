/// <reference types="cypress" />


describe('Testes de Cadastro', () => {

  beforeEach(() => {
    cy.visit('https://blocoroyale.infy.click/?r=registrar');
  });

  it('Deve cadastrar um usuário com sucesso', () => {
    const email = `usuario${Date.now()}@teste.com`;

    cy.get('[name="nome"]')
      .type('João Silva');

    cy.get('[name="email"]')
      .type(email);

    cy.get('[name="senha"]')
      .type('Senha@123');

    cy.get('[name="senha2"]')
      .type('Senha@123');

    cy.get('.botao')
      .click();

    cy.contains('Cadastro realizado! Entre com seu e-mail e senha.')
      .should('be.visible');
  });

});
