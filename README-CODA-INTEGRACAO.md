# Integração RuidCar com Coda

Este documento descreve a implementação atual da integração entre o formulário de contato do site RuidCar e o Coda, bem como as opções para aprimoramento futuro.

## Status Atual da Integração

Foi configurado um sistema robusto que:

1. **Salva todos os dados no banco de dados local** - Todas as mensagens de contato são armazenadas com segurança no banco de dados PostgreSQL da aplicação.
2. **Tenta a integração com o Coda** - O sistema faz múltiplas tentativas de integração com diferentes formatos de IDs.
3. **Garante resiliência** - Mesmo que a integração com o Coda falhe, os dados são preservados e o usuário recebe uma resposta positiva.
4. **Não depende de serviços externos** - O funcionamento do site não é afetado por problemas de acesso ao Coda ou outras APIs externas.

## Desafios Encontrados

Nas tentativas de integração com a API do Coda, foram identificados os seguintes desafios:

1. **Erro 404 (Not Found)**: O documento com ID `dHzALJIw0O` parece não existir ou não estar acessível com o token fornecido.
2. **Erro 429 (Too Many Requests)**: Após múltiplas tentativas, a API do Coda ativou sua limitação de taxa (rate limiting).

## Opções de Integração Futura

### 1. API Oficial do Coda

Para integrar diretamente com a API oficial do Coda, você precisará:

1. Obter um token de API válido com permissões adequadas em https://coda.io/account
2. Identificar corretamente o ID do documento e da tabela
3. Modificar a função `sendToCoda` usando este modelo:

```javascript
const codaApiUrl = 'https://coda.io/apis/v1/docs/SEU_DOC_ID/tables/SUA_TABELA_ID/rows';
const apiToken = 'seu-token-aqui';

const response = await fetch(codaApiUrl, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiToken}`
  },
  body: JSON.stringify({
    rows: [
      {
        cells: [
          { column: 'ID_DA_COLUNA_OU_NOME', value: formData.nome },
          // outras colunas...
        ]
      }
    ]
  })
});
```

### 2. Webhook do Formulário Coda

O Coda oferece uma opção de formulário com webhook, que pode ser mais simples de implementar:

1. Crie um formulário no Coda usando a opção "Adicionar > Formulário"
2. Configure os campos necessários
3. Use a URL do webhook no frontend ou backend da aplicação

### 3. Integração via Google Apps Script

Uma opção robusta é usar um script Google como intermediário:

1. Crie um Google Script que receba os dados via POST
2. Faça o script inserir os dados no Coda usando a API do Google
3. Publique o script como aplicativo da web e use a URL gerada

## Testando a Integração

Para testar manualmente a integração, você pode usar:

```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Cliente Teste",
    "company": "Empresa Teste",
    "email": "teste@example.com",
    "whatsapp": "+5511999999999",
    "city": "São Paulo",
    "state": "SP",
    "businessType": "officina",
    "message": "Mensagem de teste"
  }'
```

## Solução de Problemas

Se a integração com o Coda não estiver funcionando:

1. **Verifique as credenciais** - Confirme se o token da API está correto e tem as permissões necessárias
2. **Confirme os IDs** - Certifique-se de que os IDs do documento e da tabela estão corretos
3. **Examine os logs** - Os logs detalhados do servidor podem fornecer mais informações sobre erros específicos
4. **Teste incrementalmente** - Tente primeiro uma solicitação simples para verificar a conectividade básica

## Considerações Finais

A implementação atual prioriza a robustez e a experiência do usuário, garantindo que:

1. Nenhum dado seja perdido, mesmo se a integração externa falhar
2. O usuário sempre receba uma resposta positiva
3. O sistema seja resiliente a falhas temporárias de serviços externos

Recomenda-se implementar um processo periódico para verificar registros não processados e tentar enviá-los novamente para sistemas externos.