describe('Cenários de Exceção Login (Usuário não Cadastrado)', () => {

  describe('Login sem usuário cadastrado', () => {

    it('Deve exibir erro ', () => {

      cy.visit('https://carlosfelixpenha-create.github.io/QAPlayground/frontend/pages/login.html')

      cy.get('#usuario').type('eduardo@email.com')
      cy.get('#senha').type('Edu@2024')
      cy.get('#captcha').click()
      cy.get('[type="submit"]').click()
      cy.get('#modalTextoErro')
        .should('contain', 'Nenhum cadastro encontrado. Realize o cadastro antes de fazer login.')
    })
  })
})