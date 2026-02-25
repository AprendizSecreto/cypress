describe('Fluxos de Exceção Cadastro', () => {

  beforeEach(() => {
    cy.visit('https://carlosfelixpenha-create.github.io/QAPlayground/frontend/pages/cadastro.html')
  })

  describe('Cadastro sem sobrenome', () => {

    it('Não deve permitir cadastro de nome sem sobrenome', () => {
      cy.get('#nome').type('Edu')
      cy.get('#btnCadastrar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Nome')
    })
  })

  describe('Cadastro com caracteres especiais', () => {

    it('Não deve permitir cadastro de nome com caracteres especiais', () => {
      cy.get('#nome').type('Edu !@#')
      cy.get('#btnCadastrar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Nome')
    })
  })

  describe('Cadastro com dois espaços seguidos', () => {

    it('Não deve permitir cadastro de nome espaços seguidos', () => {
      cy.get('#nome').type('Edu  Teste')
      cy.get('#btnCadastrar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Nome')
    })
  })

  describe('Cadastro com dois caracteres no NOME', () => {

    it('Não deve permitir cadastro de nome com apenas 2 caracteres alfabéticos', () => {
      cy.get('#nome').type('Ed')
      cy.get('#btnCadastrar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Nome')
    })
  })

  describe('Cadastro com dois caracteres no SOBRENOME', () => {

    it('Não deve permitir o cadastro de Sobrenome com apenas 2 caracteres', () => {
      cy.get('#nome').type('Edu Ed')
      cy.get('#btnCadastrar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Nome')
    })
  })

  describe('Cadastro com 64 caracteres no campo Nome', () => {

    it('Deve permitir cadastro com 64 caracteres no campo Nome', () => {
      cy.get('#nome').type('dasudhaisudhasiudhasiduhasiduh awiduhasiduhaisudhwdiaushdidiasud')
      cy.get('#email').type('test@test.com')
      cy.get('#senha').type('Edu@teste123')
      cy.get('#confirmarSenha').type('Edu@teste123')
      cy.get('#btnCadastrar').click()
      cy.get('#modalMensagem')
        .should('be.visible')
        .and('contain', 'Cadastro realizado com sucesso!')
    })
  })

  describe('Cadastrar nome com acentos', () => {

    it('Deve permitir cadastro de nomes com acentos', () => {
      cy.get('#nome').type('Edu Magalhães')
      cy.get('#email').type('test@test.com')
      cy.get('#senha').type('Edu@teste123')
      cy.get('#confirmarSenha').type('Edu@teste123')
      cy.get('#btnCadastrar').click()
      cy.get('#modalMensagem')
        .should('be.visible')
        .and('contain', 'Cadastro realizado com sucesso!')
    })
  })

  describe('Cadastro com Email vazio', () => {

    it('Não deve permitir o cadastro com email em branco', () => {
      cy.get('#nome').type('dasudhaisudhasiudhasiduhasiduh awiduhasiduhaisudhwdiaushdidiasud')
      cy.get('#email').type(' ')
      cy.get('#btnCadastrar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo E-mail')
    })
  })

  describe('Cadastro com Email de domínio inválido', () => {

    it('Não deve permitir o cadastro com email de domínio inválido', () => {
      cy.get('#nome').type('dasudhaisudhasiudhasiduhasiduh awiduhasiduhaisudhwdiaushdidiasud')
      cy.get('#email').type('eduardo@testecom')
      cy.get('#btnCadastrar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo E-mail')
    })
  })

  describe('Cadastrar email com espaços', () => {

    it('Não deve permitir o cadastro de emails com espaços', () => {
      cy.get('#nome').type('dasudhaisudhasiudhasiduhasiduh awiduhasiduhaisudhwdiaushdidiasud')
      cy.get('#email')
        .invoke('val', 'eduardo@teste .com')                        //serve para definir um valor diretamente no campo, sem precisar digitar
        .trigger('input')                                           //essas funções foram utilizadas pq o navegador não estava adicionando o espaço no campo email apenas com o comando .type()
      cy.get('#email')
        .should('have.value', 'eduardo@teste .com')
      cy.get('#btnCadastrar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo E-mail')
    })
  })

  describe('Cadastrar email com 64 caracteres', () => {

    it('Deve permitir o cadastro de emails com 64 caracteres', () => {
      cy.get('#nome').type('dasudhaisudhasiudhasiduhasiduh awiduhasiduhaisudhwdiaushdidiasud')
      cy.get('#email').type('dasudhaisudhasiudhasiduhasiduhasdasdawdasdawdasdasidab@email.com')
      cy.get('#senha').type('Edu@teste123')
      cy.get('#confirmarSenha').type('Edu@teste123')
      cy.get('#btnCadastrar').click()
      cy.get('#modalMensagem')
        .should('be.visible')
        .and('contain', 'Cadastro realizado com sucesso!')
    })
  })

  describe('Cadastrar email com 65 caracteres', () => {

    it('Não deve permitir o cadastro de emails com mais de 64 caracteres', () => {
      cy.get('#nome').type('dasudhaisudhasiudhasiduhasiduh awiduhasiduhaisudhwdiaushdidiasud')
      cy.get('#email').type('dasudhaisudhasiudhasiduhasiduhassdasdawdasdawdasdasidab@email.com')
      cy.get('#btnCadastrar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo E-mail')
    })
  })
   
  describe('Cadastrar com senha em branco', () => {

    it('Não deve ser possível cadastrar com campo senha em branco', () => {

      cy.get('#nome').type('Edu Test')
      cy.get('#email').type('test@test.com')
      cy.get('#senha').type(' ')
      cy.get('#btnCadastrar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Senha')
    })
  })

  describe('Cadastrar com senha possuindo apenas números', () => {

    it('Não deve ser possível cadastrar com campo senha possuindo apenas números', () => {

      cy.get('#nome').type('Edu Test')
      cy.get('#email').type('test@test.com')
      cy.get('#senha').type('123456')
      cy.get('#btnCadastrar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Senha')
    })
  })

  describe('Cadastrar com senha possuindo apenas números e letras minúsculas', () => {

    it('Não deve ser possível cadastrar com campo senha possuindo apenas números e letras minúsculas', () => {

      cy.get('#nome').type('Edu Test')
      cy.get('#email').type('test@test.com')
      cy.get('#senha').type('12edu12')
      cy.get('#btnCadastrar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Senha')
    })
  })

  describe('Cadastrar com senha possuindo números, letras minúsculas e caracteres especiais', () => {

    it('Não deve ser possível cadastrar com campo senha possuindo apenas números e letras minúsculas', () => {

      cy.get('#nome').type('Edu Test')
      cy.get('#email').type('test@test.com')
      cy.get('#senha').type('12edu1@')
      cy.get('#confirmarSenha').type('12edu1@')
      cy.get('#btnCadastrar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Senha')
    })
  })

  describe('Cadastrar com senha possuindo números, letras minúsculas, letras maiúsculas e caracteres especiais', () => {

    it('Não deve ser possível cadastrar com campo senha possuindo apenas números e letras minúsculas', () => {

      cy.get('#nome').type('Edu Test')
      cy.get('#email').type('test@test.com')
      cy.get('#senha').type('12Edu1@')
      cy.get('#confirmarSenha').type('12Edu1@')
      cy.get('#btnCadastrar').click()
      cy.get('#modalMensagem')
        .should('be.visible')
        .and('contain', 'Cadastro realizado com sucesso!')
    })
  })

  describe('Cadastrar com senha possuindo apenas 5 caracteres', () => {

    it('Não deve ser possível cadastrar com campo senha possuindo menos de 6 caracteres', () => {

      cy.get('#nome').type('Edu Test')
      cy.get('#email').type('test@test.com')
      cy.get('#senha').type('Edu1@')
      cy.get('#confirmarSenha').type('Edu1@')
      cy.get('#btnCadastrar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Senha')
    })
  })

  describe('Cadastrar com senha possuindo 6 caracteres', () => {

    it('Deve ser possível cadastrar com campo senha possuindo 6 caracteres', () => {

      cy.get('#nome').type('Edu Test')
      cy.get('#email').type('test@test.com')
      cy.get('#senha').type('Edu12@')
      cy.get('#confirmarSenha').type('Edu12@')
      cy.get('#btnCadastrar').click()
      cy.get('#modalMensagem')
        .should('be.visible')
        .and('contain', 'Cadastro realizado com sucesso!')
    })
  })

  describe('Cadastrar com senha possuindo 12 caracteres', () => {

    it('Deve ser possível cadastrar com campo senha possuindo 12 caracteres', () => {

      cy.get('#nome').type('Edu Test')
      cy.get('#email').type('test@test.com')
      cy.get('#senha').type('Eduardo1234@')
      cy.get('#confirmarSenha').type('Eduardo1234@')
      cy.get('#btnCadastrar').click()
      cy.get('#modalMensagem')
        .should('be.visible')
        .and('contain', 'Cadastro realizado com sucesso!')
    })
  })

  describe('Cadastrar com senha possuindo 13 caracteres', () => {

    it('Não deve ser possível cadastrar com campo senha possuindo mais de 12 caracteres', () => {

      cy.get('#nome').type('Edu Test')
      cy.get('#email').type('test@test.com')
      cy.get('#senha').type('Eduardo12345@')
      cy.get('#confirmarSenha').type('Eduardo12345@')
      cy.get('#btnCadastrar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Senha')
    })
  })

  describe('Cadastrar com senhas divergentes', () => {

    it('Não deve ser possível cadastrar com senhas diferentes', () => {

      cy.get('#nome').type('Edu Test')
      cy.get('#email').type('test@test.com')
      cy.get('#senha').type('Eduardo123@')
      cy.get('#confirmarSenha').type('Eduardo1234@')
      cy.get('#btnCadastrar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'As senhas não conferem')
    })
  })
  
  describe('Cadastrar com senhas iguais', () => {

    it('Deve ser possível cadastrar com senhas iguais', () => {

      cy.get('#nome').type('Edu Test')
      cy.get('#email').type('test@test.com')
      cy.get('#senha').type('Eduardo1234@')
      cy.get('#confirmarSenha').type('Eduardo1234@')
      cy.get('#btnCadastrar').click()
      cy.get('#modalMensagem')
        .should('be.visible')
        .and('contain', 'Cadastro realizado com sucesso!')
    })
  })

})