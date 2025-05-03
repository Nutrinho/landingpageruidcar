import { MailService } from '@sendgrid/mail';

// Configurar o serviço de email com a API do SendGrid
if (!process.env.SENDGRID_API_KEY) {
  console.warn('AVISO: SENDGRID_API_KEY não está definido. O envio de emails não funcionará.');
}

const mailService = new MailService();
if (process.env.SENDGRID_API_KEY) {
  mailService.setApiKey(process.env.SENDGRID_API_KEY);
}

// Endereço de email do Trello para onde enviar os leads
export const TRELLO_EMAIL = 'eduardo91134297+zsq4kvnmdkew6xesqnve@boards.trello.com';

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

/**
 * Enviar email usando SendGrid
 * @param params Parâmetros do email
 * @returns Boolean indicando sucesso/falha
 */
export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    if (!process.env.SENDGRID_API_KEY) {
      console.error('Falha ao enviar email: SENDGRID_API_KEY não está definido');
      return false;
    }

    // Garantindo que temos conteúdo válido
    const message: any = {
      to: params.to,
      from: params.from,
      subject: params.subject
    };
    
    // Adicionando pelo menos um tipo de conteúdo
    if (params.html && params.html.trim() !== '') {
      message.html = params.html;
    }
    if (params.text && params.text.trim() !== '') {
      message.text = params.text;
    }
    
    // Se não tiver nenhum conteúdo, adiciona um texto padrão
    if (!message.html && !message.text) {
      message.text = 'Conteúdo do lead RuidCar.';
    }
    
    await mailService.send(message);
    console.log(`Email enviado com sucesso para: ${params.to}`);
    return true;
  } catch (error: any) {
    console.error('Erro ao enviar email:', error);
    // Log mais detalhado para entender o problema
    if (error && error.response) {
      console.error('Detalhes do erro SendGrid:');
      console.error('Status:', error.response.status);
      console.error('Body:', error.response.body);
      console.error('Headers:', error.response.headers);
    }
    return false;
  }
}

/**
 * Formatar os dados do formulário de contato para email do Trello
 * @param formData Dados do formulário
 * @returns HTML formatado para o email
 */
export function formatContactDataForEmail(formData: any): string {
  const data = {
    nome: formData.nome || formData.fullName || '',
    empresa: formData.empresa || formData.company || '',
    email: formData.email || '',
    whatsapp: formData.whatsapp || '',
    cidade: formData.cidade || formData.city || '',
    estado: formData.estado || formData.state || '',
    tipoEmpresa: formData.tipoEmpresa || formData.businessType || '',
    mensagem: formData.mensagem || formData.message || '',
    dataEnvio: formData.dataEnvio || new Date().toLocaleString('pt-BR'),
    origem: formData.origem || 'Site RuidCar - Formulário de Contato'
  } as {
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
  };

  // Formatamos o título do cartão do Trello
  const title = `Lead: ${data.nome} - ${data.empresa}`;
  
  // Formatamos o conteúdo do cartão
  const content = `
<strong>Nome:</strong> ${data.nome}
<strong>Empresa:</strong> ${data.empresa}
<strong>Email:</strong> ${data.email}
<strong>WhatsApp:</strong> ${data.whatsapp}
<strong>Cidade:</strong> ${data.cidade}
<strong>Estado:</strong> ${data.estado}
<strong>Tipo de Empresa:</strong> ${data.tipoEmpresa}
<strong>Mensagem:</strong> ${data.mensagem}
<strong>Data de Envio:</strong> ${data.dataEnvio}
<strong>Origem:</strong> ${data.origem}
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
    const data = {
      nome: formData.nome || formData.fullName || '',
      empresa: formData.empresa || formData.company || '',
      email: formData.email || '',
      whatsapp: formData.whatsapp || '',
    };
    
    // Formatamos o assunto do email que se tornará o título do cartão
    const emailSubject = `Lead RuidCar: ${data.nome} - ${data.empresa}`;
    
    // Formatamos o conteúdo HTML do email
    const emailContent = formatContactDataForEmail(formData);
    
    // Parâmetros do email
    const emailParams: EmailParams = {
      to: TRELLO_EMAIL,
      from: 'noreply@example.com', // Para fins de teste. Em produção, deve ser um domínio verificado no SendGrid
      subject: emailSubject,
      html: emailContent
    };
    
    // Enviamos o email
    const result = await sendEmail(emailParams);
    
    return result;
  } catch (error) {
    console.error('Erro ao enviar contato para o Trello:', error);
    return false;
  }
}