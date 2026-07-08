# language: pt
Funcionalidade: Login
  Como usuário do sistema
  Eu quero realizar login
  Para acessar a área restrita da aplicação

  Contexto:
    Dado que estou na página de login

  @smoke
  Cenário: Login com credenciais válidas
    Quando preencho o email "usuario@teste.com"
    E preencho a senha "SenhaValida123"
    E clico em entrar
    Então devo visualizar a tela inicial logada

  @regressao
  Cenário: Login com credenciais inválidas
    Quando preencho o email "usuario@teste.com"
    E preencho a senha "senhaErrada"
    E clico em entrar
    Então devo visualizar a mensagem de erro "Credenciais inválidas"
