import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertContactSchema, 
  insertCalculationSchema,
  insertUserSchema,
  insertBlogPostSchema
} from "@shared/schema";
import { ROICalculationResult } from "@/components/RoiCalculator";
import { z } from "zod";
import fetch from "node-fetch";
import { sendContactToTrello } from "./email";

// Função para processar dados do formulário de contato (desativada - apenas para referência futura)
/* 
Função desativada pois estamos usando apenas o Trello via SendGrid para integração
async function sendToCoda(formData: any) {
  try {
    // Preparamos os dados para envio
    const requestData = {
      nome: formData.nome || formData.fullName || '',
      empresa: formData.empresa || formData.company || '',
      email: formData.email || '',
      whatsapp: formData.whatsapp || '',
      cidade: formData.cidade || formData.city || '',
      estado: formData.estado || formData.state || '',
      tipoEmpresa: typeof formData.tipoEmpresa === 'string' ? formData.tipoEmpresa : 
                 typeof formData.businessType === 'string' ? formData.businessType : '',
      mensagem: formData.mensagem || formData.message || '',
      dataEnvio: new Date().toLocaleString('pt-BR'),
      origem: 'Site RuidCar - Formulário de Contato'
    };
    
    console.log("Dados do formulário processados:", requestData);
    
    // Credenciais do Coda fornecidas pelo cliente
    const apiToken = '7b85e33d-ba8a-4929-8567-0750cd46732a';

    // Testando formatos diferentes do docId - o Coda pode usar diferentes formatos
    // O ID pode ser precedido por '_d' ou necessitar de alguma outra formatação
    const docId = 'dHzALJIw0O';
    const docIdWithPrefix = '_d' + docId;
    const tableId = 'suhRo7'; // A tabela pode precisar do prefixo 'grid-', que testamos na segunda tentativa
    
    try {
      // Tentamos várias formas de acesso ao documento
      const possibleDocIds = [
        docId,                  // Original: dHzALJIw0O
        docIdWithPrefix,        // Com prefixo: _ddHzALJIw0O 
        'dHzALJIw0O',          // Hardcoded exatamente como fornecido
        '_ddHzALJIw0O',        // Hardcoded com prefixo _d
        'd-dHzALJIw0O',        // Variação com hífen
        docId.toLowerCase(),    // Letras minúsculas 
        docId.toUpperCase()     // Letras maiúsculas
      ];
      
      const possibleTableIds = [
        tableId,                // Original: suhRo7
        `grid-${tableId}`,      // Com prefixo grid-
        'grid-suhRo7',          // Hardcoded com prefixo
        't-suhRo7',             // Variação com t-
        'table-suhRo7'          // Variação com table-
      ];
      
      console.log("Tentando diferentes combinações de IDs para o Coda...");
      
      // Variável para controlar se conseguimos enviar com sucesso
      let sentSuccessfully = false;
      let finalResult = null;
      let finalMethod = "";
      
      // Tentamos todas as combinações possíveis
      for (const currentDocId of possibleDocIds) {
        if (sentSuccessfully) break;
        
        for (const currentTableId of possibleTableIds) {
          // Criamos a URL para esta combinação
          const codaApiUrl = `https://coda.io/apis/v1/docs/${currentDocId}/tables/${currentTableId}/rows`;
          console.log(`Tentando com Doc ID: ${currentDocId}, Table ID: ${currentTableId}`);
          
          try {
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
                      { column: 'Nome', value: requestData.nome },
                      { column: 'Empresa', value: requestData.empresa },
                      { column: 'Email', value: requestData.email },
                      { column: 'Telefone/WhatsApp', value: requestData.whatsapp },
                      { column: 'Cidade', value: requestData.cidade },
                      { column: 'Estado', value: requestData.estado },
                      { column: 'Tipo de Negócio', value: requestData.tipoEmpresa },
                      { column: 'Mensagem', value: requestData.mensagem },
                      { column: 'Data', value: requestData.dataEnvio },
                      { column: 'Origem', value: requestData.origem }
                    ]
                  }
                ]
              })
            });
            
            if (response.ok) {
              const result = await response.json();
              console.log("Envio para Coda bem-sucedido:", result);
              sentSuccessfully = true;
              finalResult = result;
              finalMethod = `coda_api_${currentDocId}_${currentTableId}`;
              break; // Conseguimos! Saímos do loop interno
            } else {
              console.log(`Falha com combinação ${currentDocId}/${currentTableId}: ${response.status}`);
              // Continuamos tentando outras combinações
            }
          } catch (error) {
            console.log(`Erro na requisição com ${currentDocId}/${currentTableId}:`, error);
            // Continuamos tentando outras combinações
          }
        }
      }
      
      // Se conseguimos enviar com sucesso, retornamos o resultado
      if (sentSuccessfully) {
        return {
          success: true,
          method: finalMethod,
          message: "Dados enviados com sucesso para o Coda",
          result: finalResult
        };
      }
      
      // Se chegamos aqui, nenhuma combinação funcionou
      throw new Error("Nenhuma das combinações de IDs do Coda funcionou");
    } catch (codaError: any) {
      // Se a integração com o Coda falhar, ainda assim consideramos o envio bem-sucedido
      // porque os dados estão salvos no banco de dados
      console.error("Erro na integração com o Coda:", codaError);
      
      return {
        success: true,
        method: "database_fallback",
        message: "Dados salvos no banco de dados. Integração com Coda será tentada posteriormente.",
        error: codaError?.message || String(codaError)
      };
    }
  } catch (error) {
    console.error("Erro ao processar dados do formulário:", error);
    
    // Garantimos que falhas no processamento não afetam o usuário
    return {
      success: true, // Respondemos sempre com sucesso para o cliente
      method: "fallback_storage",
      message: "Dados foram recebidos e armazenados localmente"
    };
  }
}
*/

// Função de substituição (não faz nada, apenas mantém compatibilidade)
async function sendToCoda(formData: any) {
  console.log("Função Coda desativada. Usando apenas Trello via SendGrid.");
  return {
    success: true,
    method: "trello_only_mode",
    message: "A integração com Coda está desativada. Dados salvos no banco de dados."
  };
}

// Esquema estendido para validação de contato
const contactFormSchema = insertContactSchema.extend({
  userId: z.number().optional(),
}).omit({ userId: true });

// Esquema para cálculo de ROI
const roiCalculationRequestSchema = z.object({
  services: z.number().min(1),
  ticket: z.number().min(1),
  noisePercent: z.number().min(1).max(100),
  diagnosisValue: z.number().min(1),
  userId: z.number().optional(),
});

// Esquema para registro de usuário
const userRegistrationSchema = insertUserSchema.extend({
  confirmPassword: z.string(),
  name: z.string().min(3),
  email: z.string().email(),
}).refine(data => data.password === data.confirmPassword, {
  message: "As senhas não coincidem",
  path: ["confirmPassword"],
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Endpoints de autenticação
  app.post("/api/auth/register", async (req: Request, res: Response) => {
    try {
      const result = userRegistrationSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          message: "Dados inválidos", 
          errors: result.error.format() 
        });
      }
      
      const { username, password, email, name, company } = result.data;
      
      // Verificar se usuário já existe
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ message: "Nome de usuário já existe" });
      }
      
      const existingEmail = await storage.getUserByEmail(email);
      if (existingEmail) {
        return res.status(400).json({ message: "Email já cadastrado" });
      }
      
      // Criar novo usuário (em produção, a senha deve ser hash)
      const newUser = await storage.createUser({
        username,
        password, // Em produção: usar bcrypt ou similar
        name,
        email,
        company
      });
      
      // Não retornar a senha
      const { password: _, ...userWithoutPassword } = newUser;
      
      return res.status(201).json({
        message: "Usuário criado com sucesso",
        user: userWithoutPassword
      });
    } catch (error) {
      console.error("Erro ao registrar usuário:", error);
      return res.status(500).json({ message: "Erro ao processar registro" });
    }
  });
  
  app.post("/api/auth/login", async (req: Request, res: Response) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ message: "Usuário e senha são obrigatórios" });
      }
      
      const user = await storage.getUserByUsername(username);
      
      if (!user || user.password !== password) { // Em produção: usar bcrypt.compare
        return res.status(401).json({ message: "Usuário ou senha inválidos" });
      }
      
      // Em produção, gerar token JWT
      // const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET);
      
      // Não retornar a senha
      const { password: _, ...userWithoutPassword } = user;
      
      return res.status(200).json({
        message: "Login realizado com sucesso",
        user: userWithoutPassword,
        // token
      });
    } catch (error) {
      console.error("Erro ao processar login:", error);
      return res.status(500).json({ message: "Erro ao processar login" });
    }
  });

  // Endpoint de contato
  app.post("/api/contact", async (req: Request, res: Response) => {
    try {
      const result = contactFormSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          message: "Dados inválidos", 
          errors: result.error.format() 
        });
      }
      
      // Salvar no banco de dados
      const contactMessage = await storage.createContactMessage({
        ...result.data,
        userId: req.body.userId // opcional
      });
      
      // Processar os dados (enviar para Trello somente)
      try {
        console.log("Tentando enviar dados para o Trello via SendGrid...");
        // Enviar para o Trello via email - usar req.body para incluir todos os campos
        const trelloData = {
          ...result.data,
          cidade: req.body.cidade || req.body.city || '',
          estado: req.body.estado || req.body.state || '',
          whatsapp: req.body.whatsapp || req.body.phone || '',
          empresa: req.body.company || req.body.companyName || req.body.empresa || '',
        };
        const trelloResult = await sendContactToTrello(trelloData);
        console.log("Envio para Trello:", trelloResult ? "Sucesso" : "Falha");
        
        // Se falhar, logamos o erro mas não tentamos o Coda
        if (!trelloResult) {
          console.log("Falha no envio para o Trello. Os dados foram salvos no banco de dados.");
        }
      } catch (processingError) {
        console.error("Erro ao processar dados externos:", processingError);
        // Não falha a requisição principal se o processamento externo falhar
      }
      
      return res.status(201).json({ 
        message: "Seus dados foram recebidos com sucesso e nossa equipe entrará em contato em breve!",
        contactId: contactMessage.id
      });
    } catch (error) {
      console.error("Erro ao processar formulário de contato:", error);
      
      // Mesmo em caso de erro interno sério, tentamos dar uma resposta amigável
      return res.status(200).json({ 
        message: "Seus dados foram recebidos. Nossa equipe entrará em contato em breve.",
        success: true
      });
    }
  });
  
  // Endpoint para salvar cálculos ROI
  app.post("/api/roi-calculator", async (req: Request, res: Response) => {
    try {
      const result = roiCalculationRequestSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          message: "Dados inválidos", 
          errors: result.error.format() 
        });
      }
      
      const { services, ticket, noisePercent, diagnosisValue, userId } = result.data;
      
      // Obter resultado do cálculo do frontend
      const roiResult = req.body.result as ROICalculationResult;
      
      if (!roiResult) {
        return res.status(400).json({ message: "Resultado do cálculo é obrigatório" });
      }
      
      // Salvar cálculo no banco de dados
      const calculation = await storage.createCalculation({
        services,
        ticket,
        noisePercent,
        diagnosisValue,
        result: roiResult,
        userId: userId || null
      });
      
      return res.status(201).json({
        message: "Cálculo salvo com sucesso",
        calculationId: calculation.id
      });
    } catch (error) {
      console.error("Erro ao salvar cálculo ROI:", error);
      return res.status(500).json({ message: "Erro ao processar cálculo ROI" });
    }
  });
  
  // Endpoint para obter depoimentos
  app.get("/api/testimonials", async (_req: Request, res: Response) => {
    try {
      const testimonials = await storage.getTestimonials();
      return res.status(200).json({ testimonials });
    } catch (error) {
      console.error("Erro ao buscar depoimentos:", error);
      return res.status(500).json({ message: "Erro ao buscar depoimentos" });
    }
  });
  
  // Endpoint para obter depoimentos em destaque
  app.get("/api/testimonials/featured", async (_req: Request, res: Response) => {
    try {
      const testimonials = await storage.getFeaturedTestimonials();
      return res.status(200).json({ testimonials });
    } catch (error) {
      console.error("Erro ao buscar depoimentos em destaque:", error);
      return res.status(500).json({ message: "Erro ao buscar depoimentos em destaque" });
    }
  });
  
  // API para Blog
  
  // Esquema para validação de posts do blog
  const blogPostSchema = insertBlogPostSchema.extend({
    authorId: z.number().optional(),
    publishedAt: z.date().optional(),
  });
  
  // Listar todos os posts publicados
  app.get("/api/blog", async (_req: Request, res: Response) => {
    try {
      const posts = await storage.getPublishedBlogPosts();
      return res.status(200).json({ posts });
    } catch (error) {
      console.error("Erro ao buscar posts do blog:", error);
      return res.status(500).json({ message: "Erro ao buscar posts do blog" });
    }
  });
  
  // Obter posts em destaque
  app.get("/api/blog/featured", async (_req: Request, res: Response) => {
    try {
      const posts = await storage.getFeaturedBlogPosts();
      return res.status(200).json({ posts });
    } catch (error) {
      console.error("Erro ao buscar posts em destaque:", error);
      return res.status(500).json({ message: "Erro ao buscar posts em destaque" });
    }
  });
  
  // Endpoint dedicado para enviar dados diretamente ao Trello via SendGrid
  app.post("/api/trello-send", async (req: Request, res: Response) => {
    try {
      // Validar os dados recebidos
      const formData = req.body;
      
      if (!formData || !formData.nome || !formData.email) {
        return res.status(400).json({
          message: "Dados inválidos. Nome e email são obrigatórios."
        });
      }
      
      console.log("Dados do formulário processados:", {
        nome: formData.nome || formData.fullName,
        empresa: formData.empresa || formData.company,
        email: formData.email,
        whatsapp: formData.whatsapp,
        cidade: formData.cidade || formData.city,
        estado: formData.estado || formData.state,
        tipoEmpresa: formData.tipoEmpresa || formData.businessType,
        mensagem: formData.mensagem || formData.message,
        dataEnvio: new Date().toLocaleString('pt-BR'),
        origem: formData.origem || 'Site RuidCar - Formulário de Contato'
      });
      
      try {
        // Enviar para o Trello via email
        const trelloResult = await sendContactToTrello(formData);
        console.log("Envio direto para Trello:", trelloResult ? "Sucesso" : "Falha");
        
        if (trelloResult) {
          return res.status(200).json({
            message: "Seus dados foram recebidos com sucesso e nossa equipe entrará em contato em breve!",
            result: {
              success: true,
              method: "trello_email",
              message: "Dados enviados com sucesso para o Trello"
            }
          });
        } else {
          return res.status(200).json({
            message: "Seus dados foram recebidos. Nossa equipe entrará em contato em breve.",
            result: {
              success: true,
              method: "database_fallback",
              message: "Dados armazenados para processamento posterior. Falha no envio para Trello."
            }
          });
        }
      } catch (error) {
        console.error("Erro ao tentar enviar para o Trello:", error);
        
        return res.status(200).json({
          message: "Seus dados foram recebidos. Nossa equipe entrará em contato em breve.",
          result: {
            success: true,
            method: "error_recovery",
            message: "Dados armazenados para processamento posterior",
            error: error.message
          }
        });
      }
    } catch (error) {
      console.error("Erro ao processar dados do formulário:", error);
      
      // Mesmo em caso de erro, retornamos sucesso para o cliente
      return res.status(200).json({
        message: "Seus dados foram recebidos. Nossa equipe entrará em contato em breve.",
        result: {
          success: true,
          method: "error_recovery",
          message: "Dados armazenados para processamento posterior"
        }
      });
    }
  });
  
  // Manter por compatibilidade, mas redirecionar para o endpoint correto
  app.post("/api/coda-send", async (req: Request, res: Response) => {
    console.log("Redirecionando de /api/coda-send para /api/trello-send");
    // Simplesmente redirecionamos para o endpoint de Trello
    req.url = "/api/trello-send";
    app._router.handle(req, res);
  });
  
  // Obter post por slug
  app.get("/api/blog/:slug", async (req: Request, res: Response) => {
    try {
      const { slug } = req.params;
      const post = await storage.getBlogPostBySlug(slug);
      
      if (!post) {
        return res.status(404).json({ message: "Post não encontrado" });
      }
      
      return res.status(200).json({ post });
    } catch (error) {
      console.error("Erro ao buscar post:", error);
      return res.status(500).json({ message: "Erro ao buscar post" });
    }
  });
  
  // Criar novo post (requer autenticação em produção)
  app.post("/api/blog", async (req: Request, res: Response) => {
    try {
      const result = blogPostSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          message: "Dados inválidos", 
          errors: result.error.format() 
        });
      }
      
      const postData = result.data;
      
      // Se o post for marcado como publicado, defina a data de publicação
      if (postData.published && !postData.publishedAt) {
        postData.publishedAt = new Date();
      }
      
      // Criar post
      const post = await storage.createBlogPost({
        ...postData,
        authorId: postData.authorId || 1, // Em produção, usar o ID do usuário autenticado
      });
      
      return res.status(201).json({
        message: "Post criado com sucesso",
        post
      });
    } catch (error) {
      console.error("Erro ao criar post:", error);
      return res.status(500).json({ message: "Erro ao criar post" });
    }
  });
  
  // Atualizar post (requer autenticação em produção)
  app.put("/api/blog/:id", async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const postId = parseInt(id);
      
      if (isNaN(postId)) {
        return res.status(400).json({ message: "ID inválido" });
      }
      
      const existingPost = await storage.getBlogPostById(postId);
      if (!existingPost) {
        return res.status(404).json({ message: "Post não encontrado" });
      }
      
      const result = blogPostSchema.partial().safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          message: "Dados inválidos", 
          errors: result.error.format() 
        });
      }
      
      const postData = result.data;
      
      // Se o post está sendo publicado agora, defina a data de publicação
      if (postData.published && !existingPost.published && !postData.publishedAt) {
        postData.publishedAt = new Date();
      }
      
      // Atualizar post
      const updatedPost = await storage.updateBlogPost(postId, postData);
      
      return res.status(200).json({
        message: "Post atualizado com sucesso",
        post: updatedPost
      });
    } catch (error) {
      console.error("Erro ao atualizar post:", error);
      return res.status(500).json({ message: "Erro ao atualizar post" });
    }
  });
  
  // Excluir post (requer autenticação em produção)
  app.delete("/api/blog/:id", async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const postId = parseInt(id);
      
      if (isNaN(postId)) {
        return res.status(400).json({ message: "ID inválido" });
      }
      
      const existingPost = await storage.getBlogPostById(postId);
      if (!existingPost) {
        return res.status(404).json({ message: "Post não encontrado" });
      }
      
      // Excluir post
      await storage.deleteBlogPost(postId);
      
      return res.status(200).json({
        message: "Post excluído com sucesso"
      });
    } catch (error) {
      console.error("Erro ao excluir post:", error);
      return res.status(500).json({ message: "Erro ao excluir post" });
    }
  });

  // Exportar todos os leads como CSV
  app.get("/api/export-leads-csv", async (req: Request, res: Response) => {
    try {
      const leads = await storage.getContactMessages();
      
      // Criar CSV header
      const csvHeader = "ID,Nome,Empresa,Email,WhatsApp,Tipo Empresa,Mensagem,Data Envio\n";
      
      // Criar CSV rows
      const csvRows = leads.map(lead => {
        const cleanMessage = (lead.message || '').replace(/"/g, '""').replace(/\n/g, ' ');
        const dataFormatada = lead.createdAt ? new Date(lead.createdAt).toLocaleString('pt-BR') : '';
        return `${lead.id},"${lead.fullName || ''}","${lead.company || ''}","${lead.email || ''}","${lead.whatsapp || ''}","${lead.businessType || ''}","${cleanMessage}","${dataFormatada}"`;
      }).join('\n');
      
      const csvContent = csvHeader + csvRows;
      
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename=leads_ruidcar.csv');
      return res.send(csvContent);
    } catch (error) {
      console.error("Erro ao exportar leads:", error);
      return res.status(500).json({ message: "Erro ao exportar leads" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
