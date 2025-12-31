import { google } from 'googleapis';

// Endereço de email do Trello para onde enviar os leads
export const TRELLO_EMAIL = 'jonathanmachado33+cf4hrt8kfjcjn6sb1uht@boards.trello.com';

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

// Interface para parâmetros de email
interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

// Gmail API Integration - Using Replit Connector
let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=google-mail',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('Gmail not connected');
  }
  return accessToken;
}

async function getUncachableGmailClient() {
  const accessToken = await getAccessToken();

  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({
    access_token: accessToken
  });

  return google.gmail({ version: 'v1', auth: oauth2Client });
}

/**
 * Formata os dados do formulário no formato padrão do sistema
 * @param formData Dados do formulário em qualquer formato
 * @returns Objeto com dados formatados
 */
export function formatContactData(formData: any): ContactData {
  return {
    nome: formData.nome || formData.fullName || '',
    empresa: formData.empresa || formData.companyName || formData.company || '',
    email: formData.email || '',
    whatsapp: formData.whatsapp || formData.phone || '',
    cidade: formData.cidade || formData.city || '',
    estado: formData.estado || formData.state || '',
    tipoEmpresa: formatBusinessType(formData.tipoEmpresa || formData.companyType || formData.businessType || ''),
    mensagem: formData.mensagem || formData.message || '',
    dataEnvio: formData.dataEnvio || new Date().toLocaleString('pt-BR'),
    origem: formData.origem || 'Site RuidCar - Formulário de Contato'
  };
}

/**
 * Formata o tipo de negócio para exibição
 */
function formatBusinessType(businessType: string): string {
  if (businessType === 'officina' || businessType === 'oficina') return 'Oficina Mecânica';
  if (businessType === 'blindadora') return 'Blindadora';
  if (businessType === 'auto-center') return 'Auto Center';
  return businessType;
}

/**
 * Enviar email usando Gmail API (Replit Connector)
 * @param params Parâmetros do email
 * @returns Boolean indicando sucesso/falha
 */
export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    console.log('📧 Enviando email via Gmail API...');
    
    const gmail = await getUncachableGmailClient();
    
    const emailLines = [
      `To: ${params.to}`,
      `Subject: ${params.subject}`,
      'Content-Type: text/html; charset=utf-8',
      'MIME-Version: 1.0',
      '',
      params.html || params.text || ''
    ];
    
    const email = emailLines.join('\r\n');
    const encodedEmail = Buffer.from(email).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    
    await gmail.users.messages.send({
      userId: 'me',
      requestBody: {
        raw: encodedEmail
      }
    });
    
    console.log(`✅ Email enviado com sucesso para: ${params.to}`);
    return true;
  } catch (error: any) {
    console.error('❌ Erro ao enviar email:', error.message || error);
    return false;
  }
}

/**
 * Formatar os dados do formulário de contato para email do Trello
 * @param formData Dados do formulário
 * @returns HTML formatado para o email
 */
export function formatContactDataForEmail(formData: any): string {
  const data = formatContactData(formData);
  
  const title = `Lead: ${data.nome} - ${data.empresa}`;
  
  const content = `
<strong>Nome:</strong> ${data.nome}<br>
<strong>Empresa:</strong> ${data.empresa}<br>
<strong>Email:</strong> ${data.email}<br>
<strong>WhatsApp:</strong> ${data.whatsapp}<br>
<strong>Cidade:</strong> ${data.cidade}<br>
<strong>Estado:</strong> ${data.estado}<br>
<strong>Tipo de Empresa:</strong> ${data.tipoEmpresa}<br>
<strong>Mensagem:</strong> ${data.mensagem}<br>
<strong>Data de Envio:</strong> ${data.dataEnvio}<br>
<strong>Origem:</strong> ${data.origem}<br>
  `;
  
  return `<h1>${title}</h1>${content}`;
}

/**
 * Enviar dados do formulário para o Trello via email
 * @param formData Dados do formulário
 * @returns Boolean indicando sucesso/falha
 */
export async function sendContactToTrello(formData: any): Promise<boolean> {
  try {
    console.log('Dados do formulário processados:', formData);
    
    const data = formatContactData(formData);
    
    const emailSubject = `Novo lead: ${data.nome} - ${data.empresa}`;
    const emailContent = formatContactDataForEmail(formData);
    
    const emailParams: EmailParams = {
      to: TRELLO_EMAIL,
      from: '',
      subject: emailSubject,
      html: emailContent
    };
    
    const result = await sendEmail(emailParams);
    
    if (result) {
      console.log('Email enviado com sucesso para o Trello');
    } else {
      console.log('Falha ao enviar email para o Trello. Os dados foram salvos no banco de dados.');
    }
    
    return result;
  } catch (error) {
    console.error('Erro ao enviar contato para o Trello:', error);
    return false;
  }
}
