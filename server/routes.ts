import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Rota de login do proprietário - APENAS credenciais em variáveis de ambiente
  app.post("/api/owner/login", (req, res) => {
    const { username, password } = req.body;
    
    // Busca credenciais das variáveis de ambiente (configuradas secretamente)
    const ownerUsername = process.env.OWNER_USERNAME;
    const ownerPassword = process.env.OWNER_PASSWORD;

    // Validação: apenas o proprietário pode acessar
    if (username === ownerUsername && password === ownerPassword) {
      // Gera um token simples (em produção use JWT)
      const token = Buffer.from(`${username}:${Date.now()}`).toString('base64');
      res.json({ success: true, token });
    } else {
      res.status(401).json({ success: false, message: "Credenciais inválidas" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
