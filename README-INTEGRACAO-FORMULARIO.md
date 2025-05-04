# Integração do Formulário de Contato RuidCar

Este documento descreve a implementação atual da integração do formulário de contato do site RuidCar com serviços externos e sistema de armazenamento local.

## Abordagem Atual

A implementação atual segue uma filosofia de "defesa em profundidade" com múltiplas camadas de segurança para garantir que nenhum dado de leads seja perdido:

1. **Armazenamento local em banco de dados** - Todos os dados são salvos no banco de dados PostgreSQL
2. **Integração primária com Trello** - Preparada para enviar dados para um quadro do Trello via email (requer configuração adicional)
3. **Fallback para Coda** - Preparada como alternativa se a integração com o Trello falhar (requer configuração adicional)
4. **Experiência do usuário preservada** - Independentemente do status das integrações externas, o usuário sempre recebe uma resposta positiva

## Status Atual

**✅ Implementado e Funcionando:**
- Sistema de armazenamento local em banco de dados
- Interface para envio de dados de contato
- Sistema de fallback para garantir captura de leads
- Estrutura para integração com serviços externos

**⚠️ Requer Configuração Adicional:**
- Integração com SendGrid para envio de emails ao Trello
- Integração com a API do Coda

## Integração com o Trello

A integração com o Trello utiliza o recurso de "Email para Cartão" do Trello:

1. **Email dedicado**: `eduardo91134297+zsq4kvnmdkew6xesqnve@boards.trello.com`
2. **Formato do email**: O email contém informações bem formatadas para serem exibidas no cartão Trello
3. **Envio via SendGrid**: Utiliza a API do SendGrid para enviar emails para o endereço do Trello

### Requisitos para ativação completa da integração com Trello

Para que a integração funcione corretamente em ambiente de produção, é necessário:

1. Uma conta verificada no SendGrid
2. Um domínio verificado para envio de emails (atualmente configurado como `noreply@example.com`, deve ser alterado para um domínio real)
3. Uma API Key do SendGrid com permissões de envio de email
4. Verificação do endereço de email do Trello

## Integração com o Coda (Fallback)

Como solução de contingência, o sistema está preparado para enviar os dados para o Coda se a integração com o Trello falhar.

### Requisitos para ativação da integração com Coda

Para completar a integração com o Coda, é necessário:

1. Confirmar o Document ID e Table ID corretos
2. Verificar se o token da API está ativo e com permissões suficientes
3. Configurar os mapeamentos de campos corretamente

### Detalhes da tentativa de integração com Coda

- **Document ID tentado**: dHzALJIw0O (necessita verificação)
- **Table ID tentado**: suhRo7 (necessita verificação)
- **API Token**: 7b85e33d-ba8a-4929-8567-0750cd46732a (necessita verificação)

## Fluxo de Processamento de Dados

1. O usuário preenche e envia o formulário de contato
2. Os dados são salvos no banco de dados PostgreSQL (garantindo que nada é perdido)
3. O sistema tenta enviar os dados para o Trello via SendGrid (quando configurado)
4. Se a integração com o Trello falhar, o sistema tenta enviar para o Coda (quando configurado)
5. O usuário recebe uma resposta positiva independentemente do resultado das integrações

## Solução de Problemas

Se os leads não estiverem chegando aos serviços externos:

1. **Verifique o banco de dados** - Todos os leads estão sendo salvos localmente e podem ser recuperados
2. **Para a integração com SendGrid/Trello**:
   - Verifique se a API Key do SendGrid está ativa e correta
   - Confirme se o domínio de email remetente está verificado no SendGrid
   - Verifique se o email do Trello está correto

3. **Para a integração com Coda**:
   - Verifique os IDs do documento e da tabela
   - Confirme se o token da API tem permissões de escrita
   - Verifique os limites de taxa da API do Coda

## Próximos Passos Recomendados

1. **Verificar credenciais** - Confirmar todas as credenciais e chaves de API
2. **Completar configuração do SendGrid** - Adicionar um domínio verificado para envio de emails
3. **Verificar IDs do Coda** - Confirmar os IDs corretos do documento e tabela
4. **Implementar monitoramento** - Adicionar alertas para notificar a equipe em caso de falhas nas integrações