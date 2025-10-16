describe('API Automation Exercise', () => {

  const baseUrl = 'https://automationexercise.com/api';
  const random = Math.floor(Math.random() * 10000);

  // 1
  it('Dado que há produtos cadastrados, quando eu listar os produtos, então deve retornar a lista com status 200', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/productsList`
    }).then((response) => {
      // const body = response.body;
      const body = JSON.parse(response.body);
      // expect(response.status).to.eq(200);
      expect(body).to.have.property('products');
      expect(body.products).to.be.an('array');
      expect(body.products[0]).to.have.all.keys(
        'id', 'name', 'price', 'brand', 'category'
      );
    });
  });

  // 2
  it('Dado que a rota não permite POST, quando eu enviar uma requisição POST, então deve retornar status 405 e mensagem de erro', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/productsList`
    }).then((response) => {
      // const body = response.body;
      const body = JSON.parse(response.body);
      // expect(response.status).to.eq(405);
      expect(body.responseCode).to.eq(405);
      expect(body).to.have.property('message');
      expect(body.message).to.include('This request method is not supported');
    });
  });

  // 3
  it('Dado que o sistema possui marcas cadastradas, quando o usuário solicita a lista de marcas, então o sistema deve retornar a lista de marcas e o status 200.', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/brandsList`
    }).then((response) => {
      // const body = response.body;
      const body = JSON.parse(response.body);
      expect(response.status).to.eq(200);
      expect(body).to.have.property('brands');
      expect(body.brands).to.be.an('array');
      expect(body.brands[0]).to.have.all.keys('id', 'brand');
    });
  });

  // 4
  it('Dado que existe um produto válido cadastrado, quando o usuário busca por esse produto, então o sistema deve retornar o produto e o status 200.', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/searchProduct`,
      form: true,
      body: { search_product: 'top' }
    }).then((response) => {
      // const body = response.body;
      const body = JSON.parse(response.body);
      // expect(response.status).to.eq(200);
      expect(body).to.have.property('products');
      expect(body.products).to.be.an('array');
      expect(body.products[0].name.toLowerCase()).to.include('top');
    });
  });

  // 5
  it('Dado que a requisição é enviada sem o parâmetro search_product, quando o usuário tenta buscar um produto, então o sistema deve retornar erro 400.', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/searchProduct`,
      form: true,
      body: {}
    }).then((response) => {
      // const body = response.body;
      const body = JSON.parse(response.body);
      // expect(response.status).to.eq(400);
      expect(body.responseCode).to.eq(400);
      expect(body).to.have.property('message');
      expect(body.message).to.include('Bad request');
    });
  });

  // 6
  it('Dado que o usuário informa dados de login inválidos, quando ele tenta realizar o login, então o sistema deve retornar erro 404.', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/verifyLogin`,
      form: true,
      body: {
        email: 'naoexiste@example.com',
        password: 'senhaerrada'
      }
    }).then((response) => {
      // const body = response.body;
      const body = JSON.parse(response.body);
      // expect(response.status).to.eq(404);
      expect(body.responseCode).to.eq(404);
      expect(body).to.have.property('message');
      expect(body.message).to.include('User not found!');
    });
  });

  // 7
  it('Dado que o usuário envia os dados válidos para cadastro, quando a requisição de criação de usuário é realizada, então o sistema deve criar um novo usuário e retornar o status 201.', () => { 
    cy.request({
      method: 'POST',
      url: `${baseUrl}/createAccount`,
      form: true,
      body: {
        name: `UsuarioTeste${random}`,
        email: `usuario${random}@example.com`,
        password: '123456',
        title: 'Mr',
        birth_date: '1',
        birth_month: '1',
        birth_year: '2000',
        firstname: 'Teste',
        lastname: 'Usuario',
        company: 'Cypress Test',
        address1: 'Rua Teste',
        country: 'Brazil',
        zipcode: '12345',
        state: 'SP',
        city: 'São Paulo',
        mobile_number: '11999999999'
      },
      failOnStatusCode: false
    }).then((response) => {
      // const body = response.body;
      const body = JSON.parse(response.body);
      // expect(response.status).to.eq(201);
      expect(body.responseCode).to.eq(201);
      expect(body).to.have.property('message');
      expect(body.message).to.include('User created!');
    });
  });

  // 8
  it('Dado que o usuário informa dados de login válidos, quando ele tenta realizar o login, então o sistema deve validar as credenciais e retornar o status 200.', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/verifyLogin`,
      form: true,
      body: {
        email: `usuario${random}@example.com`,
        password: '123456'
      }
    }).then((response) => {
      // const body = response.body;
      const body = JSON.parse(response.body);
      expect(response.status).to.eq(200);
      expect(body).to.have.property('message');
      expect(body.message).to.include('User exists!');
    });
  });

  // 9
  it('Dado que o usuário possui uma conta existente, quando ele solicita a exclusão da conta, então o sistema deve excluir a conta e retornar o status 200.', () => {
    cy.request({
      method: 'DELETE',
      url: `${baseUrl}/deleteAccount`,
      form: true,
      body: {
        email: `usuario${random}@example.com`,
        password: '123456'
      },
    }).then((response) => {
      // const body = response.body;
      const body = JSON.parse(response.body);
      expect(response.status).to.eq(200);
      expect(body).to.have.property('message');
      expect(body.message).to.include('Account deleted!');
    });
  });

});