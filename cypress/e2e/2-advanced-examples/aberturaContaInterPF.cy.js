describe('Abertura de Conta Pessoa Física - Banco Inter', () => {


    it('Deve preencher o formulário de abertura de conta PF com sucesso', () => {
        cy.visit('https://inter.co/');
cy.get("#onetrust-accept-btn-handler").click()
cy.get('button[title="Abra sua conta"]').filter(':visible').first().scrollIntoView().click({force:true})
//cy.contains ('button','Abra sua conta').click()
cy.get("#nome").type("João da Silva")
cy.get("#celular").type("11999999999")
cy.get("#email").type("teste@teste.com.br")
cy.get("#cpf").type("123.456.789-09")
cy.get("#dataNascimento").type("01011990")
cy.xpath("//label[@class='form-label-check fs-14 lh-17']").click()
cy.get('button[title="Continuar"]').filter(':visible').first().scrollIntoView().click({force:true});








    })
})




