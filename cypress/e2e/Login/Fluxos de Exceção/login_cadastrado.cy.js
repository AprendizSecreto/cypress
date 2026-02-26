describe('Cenários de Exceção Login (Usuário Cadastrado)', () => {

  const usuario = {
    nome: 'Edu Test',
    email: 'edu@test.com',
    senha: 'Eduardo123@'
  }

  beforeEach(() => {
    cy.session('usuario-cadastrado', () => {

      cy.visit('https://carlosfelixpenha-create.github.io/QAPlayground/frontend/pages/cadastro.html')

      cy.get('#nome').type(usuario.nome)
      cy.get('#email').type(usuario.email)
      cy.get('#senha').type(usuario.senha)
      cy.get('#confirmarSenha').type(usuario.senha)
      cy.get('#btnCadastrar').click()

    })
  })

  describe('Login com senha incorreta', () => {

    it('Deve exibir erro ao informar senha inválida', () => {

      cy.visit('https://carlosfelixpenha-create.github.io/QAPlayground/frontend/pages/login.html')

      cy.get('#usuario').type(usuario.email)
      cy.get('#senha').type('senhaErrada')
      cy.get('#captcha').click()
      cy.get('[type="submit"]').click()
      cy.get('#modalTextoErro')
        .should('contain', 'Usuário ou senha inválidos.')
    })

  })

  describe('Login com usuário incorreto', () => {

    it('Deve exibir erro ao informar usuário inválido', () => {

      cy.visit('https://carlosfelixpenha-create.github.io/QAPlayground/frontend/pages/login.html')

      cy.get('#usuario').type('naoexiste@test.com')
      cy.get('#senha').type(usuario.senha)
      cy.get('#captcha').click()
      cy.get('[type="submit"]').click()
      cy.get('#modalTextoErro')
        .should('contain', 'Usuário ou senha inválidos.')
    })

  }) 

  describe('Login com usuário em branco', () => {

    it('Deve exibir mensagem de erro ao deixar campo usuário em branco', () => {

      cy.visit('https://carlosfelixpenha-create.github.io/QAPlayground/frontend/pages/login.html')

      cy.get('#usuario').type('  ')
      cy.get('#senha').type(usuario.senha)
      cy.get('#captcha').click()
      cy.get('[type="submit"]').click()
      cy.get('#modalTextoErro')
        .should('contain', 'Preencher corretamente o campo Usuário!')
    })

  })

  describe('Login com senha em branco', () => {

    it('Deve exibir mensagem de erro ao deixar campo senha em branco', () => {

      cy.visit('https://carlosfelixpenha-create.github.io/QAPlayground/frontend/pages/login.html')

      cy.get('#usuario').type(usuario.email)
      cy.get('#senha').type('   ')
      cy.get('#captcha').click()
      cy.get('[type="submit"]').click()
      cy.get('#modalTextoErro')
        .should('contain', 'Preencher corretamente o campo Senha!')
    })

  })

})