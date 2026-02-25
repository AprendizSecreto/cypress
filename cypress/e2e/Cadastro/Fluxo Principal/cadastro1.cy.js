describe('Cadastro de Usuário', () => {

  beforeEach(() => {
    cy.visit('https://carlosfelixpenha-create.github.io/QAPlayground/frontend/pages/cadastro.html')
  })

    it('Deve cadastrar com sucesso quando todos os campos forem válidos', () => {

      cy.get('#nome').type('Edu Test')
      cy.get('#email').type('eduardo.tavares@conecthus.org.br')
      cy.get('#senha').type('Edu@2024')
      cy.get('#confirmarSenha').type('Edu@2024')
      cy.get('#btnCadastrar').click()
      cy.get('#modalMensagem')
        .should('be.visible')
        .and('contain', 'Cadastro realizado com sucesso!')
    })
  })