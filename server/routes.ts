import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

interface ContactFormData {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  businessType: string;
  message: string;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const formData: ContactFormData = req.body;
      
      // Validate form data
      if (!formData.fullName || !formData.email || !formData.message) {
        return res.status(400).json({ 
          message: "Nome completo, email e mensagem são obrigatórios" 
        });
      }
      
      // In a real application, you would save this to a database
      // and potentially send an email notification
      
      // For demo purposes, we'll just return success
      return res.status(200).json({ 
        message: "Mensagem recebida com sucesso",
        data: formData
      });
    } catch (error) {
      console.error("Error handling contact form submission:", error);
      return res.status(500).json({ 
        message: "Erro ao processar formulário de contato" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
