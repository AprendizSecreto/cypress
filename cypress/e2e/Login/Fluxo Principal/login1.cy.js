describe('Cenários de Login', () => {

  const usuario = {
    nome: 'Edu Test',
    email: 'edu@test.com',
    senha: 'Eduardo123@'
  }

  beforeEach(() => {
    cy.visit('https://carlosfelixpenha-create.github.io/QAPlayground/frontend/pages/cadastro.html')

    cy.get('#nome').type(usuario.nome)
    cy.get('#email').type(usuario.email)
    cy.get('#senha').type(usuario.senha)
    cy.get('#confirmarSenha').type(usuario.senha)
    cy.get('#btnCadastrar').click()
  })

  describe('Login com sucesso', () => {

    it('Deve realizar login com credenciais válidas', () => {

      cy.visit('https://carlosfelixpenha-create.github.io/QAPlayground/frontend/pages/login.html')

      cy.get('#usuario').type(usuario.email)
      cy.get('#senha').type(usuario.senha)
      cy.get('#captcha').click()
      cy.get('[type="submit"]').click()

      cy.get('#modalMensagem')
        .should('contain', 'Login realizado com sucesso')
    })
  })
})