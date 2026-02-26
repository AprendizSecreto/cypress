describe('Cadastro de Endereço', () => {

  beforeEach(() => {
    cy.visit('https://carlosfelixpenha-create.github.io/QAPlayground/frontend/pages/formulario-1.html')
  })

  describe('Cadastrar com Logradouro possuindo apenas números', () => {

    it('Deve exibir mensagem de erro', () => {

      cy.get('#logradouro').type('12345')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Condominio')
      cy.get('#bairro').type('Edu@2024')
      cy.get('#cidade').type('Manaus')
      cy.get('#estado').type('AM')
      cy.get('#cep').type('69037900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Logradouro') //aqui apresenta erro, nos requisitos é informado que não deve aceitar apenas números
    })
  })

  describe('Cadastrar com Logradouro possuindo apenas letras', () => {

    it('Deve Cadastrar endereço com sucesso', () => {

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

  describe('Cadastrar com Logradouro possuindo letras e números', () => {

    it('Deve Cadastrar endereço com sucesso', () => {

      cy.get('#logradouro').type('Coronel 12')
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

  describe('Cadastrar com Logradouro em branco', () => {

    it('Não deve ser possível cadastrar endereço com logradouro em branco', () => {

      cy.get('#logradouro').type(' ')
      cy.get('#btnSalvar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Logradouro')
    })
  })

  describe('Cadastrar com Número em branco', () => {

    it('Não deve ser possível cadastrar endereço com número em branco', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type(' ')
      cy.get('#btnSalvar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Número')
    })
  })

  describe('Cadastrar com Número possuindo letras', () => {

    it('Não deve ser possível cadastrar endereço com campo número possuindo letras', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('Teste')
      cy.get('#complemento').type('Condominio')
      cy.get('#bairro').type('Edu@2024')
      cy.get('#cidade').type('Manaus')
      cy.get('#estado').type('AM')
      cy.get('#cep').type('69037900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Número')
    })
  })

  describe('Cadastrar com Número possuindo caracteres especiais', () => {

    it('Não deve ser possível cadastrar endereço com campo número possuindo caracteres especiais', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('!@#$%')
      cy.get('#complemento').type('Condominio')
      cy.get('#bairro').type('Edu@2024')
      cy.get('#cidade').type('Manaus')
      cy.get('#estado').type('AM')
      cy.get('#cep').type('69037900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Número')
    })
  })

  describe('Cadastrar Endereço com campo Complemento em branco', () => {

    it('Deve ser possível cadastrar endereço com campo complemento em branco', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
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

  describe('Cadastrar Endereço com campo Complemento possuindo letras, numeros e caracteres especiais', () => {

    it('Deve ser possível cadastrar endereço com campo Complemento possuindo qualquer tipo de caractere', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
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

  describe('Cadastrar Endereço com campo Bairro em branco', () => {

    it('Não deve ser possível cadastrar endereço com campo bairro em branco', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
      cy.get('#cidade').type('Manaus')
      cy.get('#estado').type('AM')
      cy.get('#cep').type('69037900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Bairro')
    })
  })

  describe('Cadastrar Endereço com campo Bairro possuindo 2 caracteres', () => {

    it('Não deve ser possível cadastrar endereço com campo bairro possuindo menos de 3 caracteres', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
      cy.get('#bairro').type('Ed')
      cy.get('#cidade').type('Manaus')
      cy.get('#estado').type('AM')
      cy.get('#cep').type('69037900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Bairro')
    })
  })

  describe('Cadastrar Endereço com campo Bairro possuindo 3 caracteres', () => {

    it('Deve ser possível cadastrar endereço', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
      cy.get('#bairro').type('Edu')
      cy.get('#cidade').type('Manaus')
      cy.get('#estado').type('AM')
      cy.get('#cep').type('69037900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTexto')
        .should('be.visible')
        .and('contain', 'Endereço cadastrado com sucesso!')
    })
  })

  describe('Cadastrar Endereço com campo Bairro possuindo apenas 1 numero', () => {

    it('Não deve ser possível cadastrar endereço com campo bairro possuindo números isolados', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
      cy.get('#bairro').type('1')
      cy.get('#cidade').type('Manaus')
      cy.get('#estado').type('AM')
      cy.get('#cep').type('69037900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Bairro')
    })
  })

  describe('Cadastrar Endereço com campo Cidade em possuindo 2 caracteres', () => {

    it('Não deve ser possível cadastrar endereço com campo cidade possuindo menos de 3 caracteres', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
      cy.get('#bairro').type('Edu')
      cy.get('#cidade').type('Ma')
      cy.get('#estado').type('AM')
      cy.get('#cep').type('69037900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Cidade')
    })
  })

  describe('Cadastrar Endereço com campo Cidade em possuindo 3 caracteres', () => {

    it('Deve ser possível cadastrar endereço com campo cidade possuindo 3 caracteres', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
      cy.get('#bairro').type('Edu')
      cy.get('#cidade').type('Man')
      cy.get('#estado').type('AM')
      cy.get('#cep').type('69037900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTexto')
        .should('be.visible')
        .and('contain', 'Endereço cadastrado com sucesso!')
    })
  })

  describe('Cadastrar Endereço com campo Cidade em branco', () => {

    it('Não deve ser possível cadastrar endereço com campo cidade possuindo menos de 3 caracteres', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
      cy.get('#bairro').type('Edu')
      cy.get('#estado').type('AM')
      cy.get('#cep').type('69037900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Cidade')
    })
  })
  
    describe('Cadastro de Endereço - Estados válidos', () => {

  const estadosValidos = [
    'AC','AL','AP','AM','BA','CE','DF','ES','GO','MA',
    'MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN',
    'RS','RO','RR','SC','SP','SE','TO'
  ]

  estadosValidos.forEach((uf) => {

    it(`Deve cadastrar com sucesso para o estado ${uf}`, () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
      cy.get('#bairro').type('Edu')
      cy.get('#cidade').type('Manaus')
      cy.get('#estado').clear().type(uf)
      cy.get('#cep').type('69037900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTexto')
        .should('be.visible')
        .and('contain', 'Endereço cadastrado com sucesso!')
    })
  })
})

  describe('Cadastrar Endereço com campo Estado possuindo estados inválidos', () => {

    it('Não deve ser possível realizar cadastro', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
      cy.get('#bairro').type('Edu')
      cy.get('#cidade').type('123')
      cy.get('#estado').type('OO')
      cy.get('#cep').type('69037900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Estado')
    })
  })

  describe('Cadastrar Endereço com campo Estado em branco', () => {

    it('Não deve ser possível realizar cadastro', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
      cy.get('#bairro').type('Edu')
      cy.get('#cidade').type('123')
      cy.get('#cep').type('69037900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo Estado')
    })
  })

  describe('Cadastrar Endereço com campo Estado estando preenchido com letras minúsculas (com um estado válido)', () => {

    it('Deve ser possível realizar cadastro', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
      cy.get('#bairro').type('Edu')
      cy.get('#cidade').type('123')
      cy.get('#estado').type('am')
      cy.get('#cep').type('69037900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTexto')
        .should('be.visible')
        .and('contain', 'Endereço cadastrado com sucesso!')
    })
  })

  describe('Cadastrar Endereço com campo CEP possuindo apenas 7 números', () => {

    it('Não deve ser possível realizar cadastro', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
      cy.get('#bairro').type('Edu')
      cy.get('#cidade').type('123')
      cy.get('#estado').type('AM')
      cy.get('#cep').type('6903790')
      cy.get('#btnSalvar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo CEP')
    })
  })

  describe('Cadastrar Endereço com campo CEP possuindo apenas 8 números', () => {

    it('Deve ser possível realizar cadastro', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
      cy.get('#bairro').type('Edu')
      cy.get('#cidade').type('123')
      cy.get('#estado').type('AM')
      cy.get('#cep').type('69037900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTexto')
        .should('be.visible')
        .and('contain', 'Endereço cadastrado com sucesso!')
    })
  })

  describe('Cadastrar Endereço com campo CEP em branco', () => {

    it('Deve ser possível realizar cadastro', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
      cy.get('#bairro').type('Edu')
      cy.get('#cidade').type('123')
      cy.get('#estado').type('AM')
      cy.get('#btnSalvar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo CEP')
    })
  })

  describe('Cadastrar Endereço inputando manualmente o - no campo CEP', () => {

    it('Deve ser possível realizar cadastro', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
      cy.get('#bairro').type('Edu')
      cy.get('#cidade').type('123')
      cy.get('#estado').type('AM')
      cy.get('#cep').type('69037-900')
      cy.get('#btnSalvar').click()
      cy.get('#modalTexto')
        .should('be.visible')
        .and('contain', 'Endereço cadastrado com sucesso!')
    })
  })

  describe('Cadastrar Endereço com campo CEP possuindo letras e caracteres especiais', () => {

    it('Deve ser possível realizar cadastro', () => {

      cy.get('#logradouro').type('Coronel')
      cy.get('#numero').type('5803')
      cy.get('#complemento').type('Test123!@#')
      cy.get('#bairro').type('Edu')
      cy.get('#cidade').type('123')
      cy.get('#estado').type('AM')
      cy.get('#cep').type('Edutes@#')
      cy.get('#btnSalvar').click()
      cy.get('#modalTextoErro')
        .should('be.visible')
        .and('contain.text', 'Preencher corretamente o campo CEP')
    })
  })

})