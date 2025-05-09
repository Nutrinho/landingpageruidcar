// Definições para integração direta com o Trello
// NOTA: É necessário configurar um Token e Key do Trello para uso em produção
const TRELLO_BASE_URL = 'https://api.trello.com/1';

// Lista ID onde os cartões serão criados (pode ser obtido na URL da lista no Trello)
// Este é um exemplo e deve ser substituído por um ID real de lista
const TRELLO_LIST_ID = '5f8a7b3c9d4e2f1a0b8c7d6e'; 

// Formatação de dados de contato
interface ContactData {
  nome: string;
  empresa: string;
  email: string;
  whatsapp: string;
  cidade: string;
  estado: string;
  tipoEmpresa: string;
  mensagem: string;
  dataEnvio: string;
  origem: string;
}

/**
 * Formata os dados do formulário no formato padrão do sistema
 * @param formData Dados do formulário em qualquer formato
 * @returns Objeto com dados formatados
 */
export function formatContactData(formData: any): ContactData {
  // Unificamos a nomenclatura para garantir compatibilidade
  return {
    nome: formData.nome || formData.fullName || '',
    empresa: formData.empresa || formData.company || '',
    email: formData.email || '',
    whatsapp: formData.whatsapp || '',
    cidade: formData.cidade || formData.city || '',
    estado: formData.estado || formData.state || '',
    tipoEmpresa: formatBusinessType(formData.tipoEmpresa || formData.businessType || ''),
    mensagem: formData.mensagem || formData.message || '',
    dataEnvio: formData.dataEnvio || new Date().toLocaleString('pt-BR'),
    origem: formData.origem || 'Site RuidCar - Formulário de Contato'
  };
}

/**
 * Formata o tipo de negócio para exibição
 */
function formatBusinessType(businessType: string): string {
  if (businessType === 'officina') return 'Oficina Mecânica';
  if (businessType === 'blindadora') return 'Blindadora';
  if (businessType === 'auto-center') return 'Auto Center';
  return businessType;
}

/**
 * Formatar os dados para descrição do cartão no Trello
 * @param data Dados formatados de contato
 * @returns String formatada para descrição do cartão
 */
export function formatContactDescription(data: ContactData): string {
  return `
### Informações do Lead

**Nome:** ${data.nome}
**Empresa:** ${data.empresa}
**Email:** ${data.email}
**WhatsApp:** ${data.whatsapp}
**Cidade:** ${data.cidade}
**Estado:** ${data.estado}
**Tipo de Empresa:** ${data.tipoEmpresa}

### Mensagem
${data.mensagem}

---
**Data de Envio:** ${data.dataEnvio}
**Origem:** ${data.origem}
  `;
}

/**
 * Enviar dados do formulário para o Trello via API direta
 * Esta é uma implementação alternativa que não depende do SendGrid
 * @param formData Dados do formulário
 * @returns Boolean indicando sucesso/falha
 */
export async function sendContactToTrello(formData: any): Promise<boolean> {
  console.log('Dados do formulário processados:', formData);
  
  try {
    // Como não temos as credenciais do Trello configuradas,
    // retornamos false para indicar falha no envio para o Trello
    // Isso ativará o mecanismo de fallback para salvar no banco de dados
    
    // NOTA: Em um ambiente de produção, você deve:
    // 1. Obter uma chave API e token do Trello
    // 2. Configurar esses valores como variáveis de ambiente
    // 3. Implementar a chamada real para a API do Trello
    
    // Simulação do que seria a implementação real
    /*
    const formattedData = formatContactData(formData);
    const cardName = `Lead: ${formattedData.nome} - ${formattedData.empresa}`;
    const cardDesc = formatContactDescription(formattedData);
    
    const response = await fetch(`${TRELLO_BASE_URL}/cards?key=${TRELLO_API_KEY}&token=${TRELLO_TOKEN}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: cardName,
        desc: cardDesc,
        idList: TRELLO_LIST_ID,
        pos: 'top'
      })
    });
    
    if (!response.ok) {
      throw new Error(`Erro na API do Trello: ${response.status}`);
    }
    
    return true;
    */
    
    // Para agora, vamos simular a falha para manter o comportamento esperado
    console.log('Envio direto para Trello: Falha (simulada - API não configurada)');
    return false;
  } catch (error) {
    console.error('Erro ao enviar contato para o Trello:', error);
    return false;
  }
}