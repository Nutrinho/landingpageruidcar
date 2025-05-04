# Configuração da Integração RuidCar com Trello via SendGrid

Este documento descreve os requisitos e procedimentos para configurar a integração entre o formulário de contato do site RuidCar e o Trello, utilizando o SendGrid como serviço de envio de emails.

## Funcionamento Atual do Sistema

O sistema utiliza uma abordagem em camadas para garantir que nenhum lead seja perdido:

1. **Armazenamento local em banco de dados (Primário)** - Todos os dados do formulário são salvos no banco de dados PostgreSQL da aplicação.
2. **Envio para Trello via SendGrid (Secundário)** - O sistema tenta enviar os dados para o Trello através do SendGrid.

## Status Atual

**✅ Implementado e Funcionando:**
- Sistema completo de armazenamento em banco de dados PostgreSQL
- Interface para envio de dados via formulário de contato
- Estrutura para envio de emails para o Trello via SendGrid
- Mecanismo de fallback que preserva os dados localmente em caso de falha no envio

**⚠️ Requisitos para Ativação Completa da Integração:**
- Verificação de domínio de email no SendGrid
- Configuração correta das permissões da API Key do SendGrid

## Requisitos do SendGrid

Para que a integração funcione corretamente, é necessário atender os seguintes requisitos:

1. **Conta verificada no SendGrid** - Uma conta ativa e verificada na plataforma SendGrid.
2. **API Key com permissões adequadas** - Uma API Key com permissões para envio de emails.
3. **Domínio verificado** - Um domínio verificado para o envio de emails (processo de verificação descrito abaixo).
4. **Email remetente verificado** - O email utilizado como remetente deve pertencer ao domínio verificado.

## Mensagem de Erro Atual

Atualmente, o sistema está retornando o seguinte erro ao tentar enviar emails:

```
The from address does not match a verified Sender Identity. Mail cannot be sent until this error is resolved.
```

Este erro ocorre porque o endereço de email configurado como remetente (`noreply@example.com`) não pertence a um domínio verificado no SendGrid.

## Processo de Verificação de Domínio no SendGrid

Para verificar um domínio no SendGrid:

1. Faça login na sua conta SendGrid
2. Acesse Settings > Sender Authentication
3. Clique em "Authenticate a Domain"
4. Siga as instruções para adicionar os registros DNS necessários ao seu domínio
5. Aguarde a verificação (pode levar até 48 horas, mas geralmente é mais rápido)

## Configuração do Aplicativo

Após verificar o domínio, você precisará atualizar o código para usar um endereço de email desse domínio:

1. Abra o arquivo `server/email.ts`
2. Localize a seguinte linha:
   ```typescript
   from: 'noreply@example.com',
   ```
3. Substitua por um endereço de email do seu domínio verificado, por exemplo:
   ```typescript
   from: 'site@seudominio.com.br',
   ```

## Email do Trello

O sistema está configurado para enviar os dados do formulário para o seguinte endereço de email do Trello:

```
eduardo91134297+zsq4kvnmdkew6xesqnve@boards.trello.com
```

Este é um endereço especial do Trello que, quando recebe um email, cria um cartão automaticamente no quadro configurado.

## Testes Após Configuração

Após completar a configuração:

1. Acesse o formulário de contato do RuidCar
2. Preencha os dados
3. Envie o formulário
4. Verifique se o cartão foi criado no Trello (pode levar alguns segundos)
5. Verifique os logs do servidor para confirmar o sucesso do envio

## Solução de Problemas

Se os cartões não estiverem aparecendo no Trello:

1. **Verifique os logs do servidor** - Os logs mostrarão detalhes sobre qualquer erro no envio
2. **Confirme as configurações do SendGrid** - Verifique se a API Key está ativa e com permissões corretas
3. **Verifique o domínio** - Confirme se o domínio está verificado e se o email remetente pertence a esse domínio
4. **Teste o email do Trello** - Envie um email diretamente para o endereço do Trello para confirmar que está funcionando
5. **Verifique o banco de dados** - Todos os dados estão sendo salvos localmente e podem ser recuperados

## Próximos Passos

1. Verificar um domínio no SendGrid (ex: ruidcar.com.br)
2. Atualizar o código com um endereço de email desse domínio
3. Testar a integração completa