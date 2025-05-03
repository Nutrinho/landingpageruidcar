# Integração do Formulário de Contato RuidCar

Este documento descreve a implementação atual da integração do formulário de contato do site RuidCar com serviços externos (Trello e Coda).

## Abordagem Atual

A implementação atual segue uma filosofia de "defesa em profundidade" com múltiplas camadas de segurança para garantir que nenhum dado de leads seja perdido:

1. **Armazenamento local em banco de dados** - Todos os dados são salvos no banco de dados PostgreSQL
2. **Integração primária com Trello** - Os dados são enviados para um quadro do Trello via email
3. **Fallback para Coda** - Se a integração com o Trello falhar, o sistema tenta enviar para o Coda como alternativa
4. **Experiência do usuário preservada** - Independentemente do status das integrações externas, o usuário sempre recebe uma resposta positiva

## Integração com o Trello

A integração com o Trello utiliza o recurso de "Email para Cartão" do Trello:

1. **Email dedicado**: `eduardo91134297+zsq4kvnmdkew6xesqnve@boards.trello.com`
2. **Formato do email**: O email contém informações bem formatadas para serem exibidas no cartão Trello
3. **Envio via SendGrid**: Utilizamos a API do SendGrid para enviar emails para o endereço do Trello

### Vantagens da integração via Trello

- Não necessita de tokens de API que podem expirar
- Cria automaticamente cartões em um quadro específico
- Permite acompanhamento do status dos leads (via recursos do Trello)
- Suporte a notificações nativas do Trello para a equipe

## Integração com o Coda (Fallback)

Como solução de contingência, o sistema tenta enviar os dados para o Coda se a integração com o Trello falhar. Esta camada adicional garante que mesmo em caso de problemas com o serviço do Trello ou do SendGrid, ainda temos uma chance de processar os dados externamente.

### Detalhes da integração com Coda

- **Document ID**: dHzALJIw0O
- **Table ID**: suhRo7
- **API Token**: 7b85e33d-ba8a-4929-8567-0750cd46732a

## Fluxo de Processamento de Dados

1. O usuário preenche e envia o formulário de contato
2. Os dados são salvos no banco de dados PostgreSQL (garantindo que nada é perdido)
3. O sistema tenta enviar os dados para o Trello via SendGrid
4. Se a integração com o Trello falhar, o sistema tenta enviar para o Coda
5. O usuário recebe uma resposta positiva independentemente do resultado das integrações

## Configuração do SendGrid

Para que o envio de emails para o Trello funcione, é necessário:

1. Uma conta no SendGrid com API Key válida
2. O email remetente (`site@ruidcar.com.br`) deve ser verificado no SendGrid
3. A API Key deve ter permissões para envio de emails

## Solução de Problemas

Se os leads não estiverem chegando ao Trello:

1. **Verifique o status do SendGrid** - Confirme se a API Key está válida e com permissões corretas
2. **Verifique o email remetente** - Confirme se o email está verificado no SendGrid
3. **Verifique o endereço do Trello** - Confirme se o endereço de email para o quadro Trello está correto
4. **Consulte os logs do servidor** - Os logs detalhados mostrarão erros específicos
5. **Verifique o banco de dados** - Todos os leads estão sendo salvos localmente e podem ser recuperados

## Recomendações

1. **Verificação periódica** - Implemente um processo de verificação periódica para garantir que a integração está funcionando corretamente
2. **Processo de recuperação** - Desenvolva um processo para recuperar e reenviar dados em caso de falhas persistentes
3. **Monitoramento** - Implemente alertas para notificar a equipe em caso de falhas recorrentes