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

// Função para enviar dados ao Coda
async function sendToCoda(formData: any) {
  // Implementação direta para integração com webhook do Coda
  const formWebhookUrl = 'https://coda.io/form/RuidCar-Lead-Capture_dHzALJIw0O/webhook';
  
  // Cabeçalhos para a requisição
  const headers = {
    'Content-Type': 'application/json'
  };

  // Para webhook de formulário Coda, precisamos enviar dados em formato chave-valor simples
  // Sem a estrutura complexa de rows/cells que é usada na API oficial
  const body = JSON.stringify({
    nome: formData.nome || formData.fullName || '',
    empresa: formData.empresa || formData.company || '',
    email: formData.email || '',
    whatsapp: formData.whatsapp || '',
    cidade: formData.cidade || formData.city || '',
    estado: formData.estado || formData.state || '',
    tipoEmpresa: formData.tipoEmpresa || formData.businessType || '',
    mensagem: formData.mensagem || formData.message || '',
    dataEnvio: new Date().toLocaleString('pt-BR'),
    origem: 'Site RuidCar'
  });

  try {
    // Tentativa de envio para o webhook do Coda
    const response = await fetch(formWebhookUrl, {
      method: 'POST',
      headers: headers,
      body: body
    });
    
    // O webhook pode retornar HTML, não JSON
    let data;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      // Se não for JSON, apenas pegar o texto da resposta
      const text = await response.text();
      data = { text, status: response.status };
    }
    
    if (!response.ok) {
      throw new Error(JSON.stringify(data));
    }
    
    return data;
  } catch (error) {
    console.error("Erro ao enviar para o webhook do Coda:", error);
    
    // Como alternativa, podemos tentar o método direto da documentação do prompt
    try {
      const directUrl = 'https://coda.io/apis/v1/docs/dHzALJIw0O/tables/Leads-RUIDCAR-SITE_suhRo7_w/rows';
      const apiToken = '9f2e1d40-e489-47fc-bc77-fbfdf78a45f8';
      
      const directResponse = await fetch(directUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiToken}`
        },
        body: JSON.stringify({
          rows: [
            {
              cells: [
                { column: 'c-Uy5J-5bI99', value: formData.nome || formData.fullName || '' },
                { column: 'c--BsvZCMtLn', value: formData.empresa || formData.company || '' },
                { column: 'c-qS2uWpfZXI', value: formData.email || '' },
                { column: 'c-_IezREDWlx', value: formData.whatsapp || '' },
                { column: 'c-uaO8u1PuI1', value: formData.empresa || formData.company || '' },
                { column: 'c-tYdJF7rpL4', value: formData.cidade || formData.city || '' },
                { column: 'c-tYdJF7rpL4', value: formData.estado || formData.state || '' },
                { column: 'c-6hcch5C_Hm', value: formData.tipoEmpresa || formData.businessType || '' },
                { column: 'c-ccPJWB2KJI', value: formData.mensagem || formData.message || '' }
              ]
            }
          ]
        })
      });
      
      // Verificar se a resposta da API direta é JSON ou não
      const directContentType = directResponse.headers.get('content-type');
      if (directContentType && directContentType.includes('application/json')) {
        return await directResponse.json();
      } else {
        const text = await directResponse.text();
        return { text, status: directResponse.status };
      }
    } catch (secondError) {
      console.error("Ambos os métodos de integração com Coda falharam:", secondError);
      throw error; // Re-lançamos o erro original
    }
  }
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
      
      // Tentar enviar para Coda
      try {
        await sendToCoda(result.data);
        console.log("Dados enviados com sucesso para o Coda");
      } catch (codaError) {
        console.error("Erro ao enviar dados para o Coda:", codaError);
        // Não falha a requisição principal se o Coda falhar
      }
      
      return res.status(201).json({ 
        message: "Mensagem recebida com sucesso",
        contactId: contactMessage.id
      });
    } catch (error) {
      console.error("Erro ao processar formulário de contato:", error);
      return res.status(500).json({ 
        message: "Erro ao processar formulário de contato" 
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
  
  // Endpoint dedicado para enviar dados diretamente ao Coda
  app.post("/api/coda-send", async (req: Request, res: Response) => {
    try {
      // Validar os dados recebidos
      const formData = req.body;
      
      if (!formData || !formData.nome || !formData.email) {
        return res.status(400).json({
          message: "Dados inválidos. Nome e email são obrigatórios."
        });
      }
      
      // Enviar para o Coda
      const result = await sendToCoda(formData);
      
      return res.status(200).json({
        message: "Dados enviados com sucesso para o Coda",
        result
      });
    } catch (error) {
      console.error("Erro ao enviar dados para o Coda:", error);
      return res.status(500).json({
        message: "Erro ao enviar dados para o Coda",
        error: error instanceof Error ? error.message : String(error)
      });
    }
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

  const httpServer = createServer(app);
  return httpServer;
}
