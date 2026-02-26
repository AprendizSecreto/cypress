describe('Cadastro de Endereço', () => {

  beforeEach(() => {
    cy.visit('https://carlosfelixpenha-create.github.io/QAPlayground/frontend/pages/formulario-1.html')
  })

  describe('Cadastrar Endereço com sucesso', () => {

    it('Deve cadastrar endereço com sucesso', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Condominio')
      cy.get('#bairro').type('Edu@2024')
      cy.get('#cidade').type('Manaus')
      cy.get('#estado').type('AM')
      cy.get('#cep').type('69037900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTexto')
        .should('be.visible')
        .and('contain', 'Endereço cadastrado com sucesso!')
    })
  })
})