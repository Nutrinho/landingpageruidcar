# Integração do Formulário com o Trello

Este documento explica como o formulário de contato está integrado com o Trello, permitindo que novos leads sejam automaticamente convertidos em cartões no seu quadro do Trello.

## Como Funciona

Quando um usuário preenche e envia o formulário de contato, o sistema:

1. Salva os dados no banco de dados PostgreSQL (sempre)
2. Tenta enviar um email para o endereço especial do Trello
3. O Trello converte automaticamente o email em um cartão no quadro configurado

## O Que Já Está Configurado

- **Endereço de Email do Trello:** `eduardo91134297+zsq4kvnmdkew6xesqnve@boards.trello.com`
- **Formato do Email:** Formatado com todas as informações do lead no formato que o Trello espera
- **Motor de Envio:** Configurado usando Nodemailer para enviar emails via SMTP (Gmail)

## O Que Você Precisa Configurar

Para que o envio de emails funcione corretamente, você precisa configurar as seguintes variáveis de ambiente no Replit:

1. **EMAIL_USER** - Um endereço de email válido (recomendado: Gmail)
2. **EMAIL_PASSWORD** - Senha do email ou "Senha de App" (recomendado para Gmail)

### Como Configurar uma Senha de App no Gmail

Se você usa Gmail, siga estes passos para criar uma senha de app segura:

1. Acesse sua [Conta Google](https://myaccount.google.com)
2. Vá para "Segurança"
3. Em "Como fazer login no Google", ative a "Verificação em duas etapas" (se ainda não estiver ativada)
4. Depois de ativar a verificação em duas etapas, volte para a página de Segurança
5. Em "Fazer login no Google", clique em "Senhas de app"
6. Selecione "Outro (nome personalizado)" como o app
7. Digite um nome como "RuidCar Formulário"
8. Clique em "Gerar"
9. Google irá gerar uma senha de 16 caracteres. Copie esta senha.
10. Use esta senha como o valor de EMAIL_PASSWORD nas variáveis de ambiente do Replit

## Como Verificar se Está Funcionando

Após configurar as variáveis de ambiente:

1. Preencha o formulário de contato no site
2. Envie o formulário
3. Verifique os registros no console do Replit - deve mostrar "✅ Email enviado com sucesso para: [trello-email]"
4. Verifique seu quadro do Trello - um novo cartão deve aparecer em alguns minutos

## Resolução de Problemas

### O Cartão Não Aparece no Trello

1. Verifique os logs do servidor para confirmar que o email foi enviado com sucesso
2. Verifique se o endereço de email do Trello está correto
3. Verifique se o email não está sendo filtrado como spam (pode acontecer nas primeiras tentativas)
4. Verifique se o endereço de email remetente (EMAIL_USER) é válido e pode enviar emails

### Erro "Credenciais Inválidas"

1. Confirme que você está usando o email correto em EMAIL_USER
2. Se estiver usando Gmail, certifique-se de usar uma "Senha de App" em vez da senha regular
3. Verifique se a conta não tem restrições adicionais de segurança que possam bloquear o acesso via SMTP

## Personalizações Possíveis

Você pode personalizar a integração modificando o arquivo `server/email.ts`:

- Formato do assunto do email (que se torna o título do cartão no Trello)
- Conteúdo HTML do email (que se torna a descrição do cartão)
- Configurações SMTP para usar outro provedor além do Gmail