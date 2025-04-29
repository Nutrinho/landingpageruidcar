import { 
  users, 
  contactMessages, 
  roiCalculations, 
  testimonials,
  type User, 
  type InsertUser,
  type ContactMessage,
  type InsertContact,
  type RoiCalculation,
  type InsertCalculation,
  type Testimonial,
  type InsertTestimonial
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Usuários
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Mensagens de contato
  createContactMessage(message: InsertContact): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
  getContactMessageById(id: number): Promise<ContactMessage | undefined>;
  markContactAsResponded(id: number): Promise<void>;
  
  // Cálculos ROI
  createCalculation(calculation: InsertCalculation): Promise<RoiCalculation>;
  getCalculationsByUserId(userId: number): Promise<RoiCalculation[]>;
  getCalculationById(id: number): Promise<RoiCalculation | undefined>;
  
  // Depoimentos
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  getTestimonials(): Promise<Testimonial[]>;
  getFeaturedTestimonials(): Promise<Testimonial[]>;
  getTestimonialById(id: number): Promise<Testimonial | undefined>;
}

export class DatabaseStorage implements IStorage {
  // Usuários
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }
  
  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }
  
  // Mensagens de contato
  async createContactMessage(message: InsertContact): Promise<ContactMessage> {
    const [contactMessage] = await db
      .insert(contactMessages)
      .values(message)
      .returning();
    return contactMessage;
  }
  
  async getContactMessages(): Promise<ContactMessage[]> {
    return db.select().from(contactMessages).orderBy(contactMessages.createdAt);
  }
  
  async getContactMessageById(id: number): Promise<ContactMessage | undefined> {
    const [message] = await db.select().from(contactMessages).where(eq(contactMessages.id, id));
    return message;
  }
  
  async markContactAsResponded(id: number): Promise<void> {
    await db.update(contactMessages)
      .set({ responded: true })
      .where(eq(contactMessages.id, id));
  }
  
  // Cálculos ROI
  async createCalculation(calculation: InsertCalculation): Promise<RoiCalculation> {
    const [roiCalc] = await db
      .insert(roiCalculations)
      .values(calculation)
      .returning();
    return roiCalc;
  }
  
  async getCalculationsByUserId(userId: number): Promise<RoiCalculation[]> {
    return db.select()
      .from(roiCalculations)
      .where(eq(roiCalculations.userId, userId))
      .orderBy(roiCalculations.createdAt);
  }
  
  async getCalculationById(id: number): Promise<RoiCalculation | undefined> {
    const [calculation] = await db
      .select()
      .from(roiCalculations)
      .where(eq(roiCalculations.id, id));
    return calculation;
  }
  
  // Depoimentos
  async createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial> {
    const [newTestimonial] = await db
      .insert(testimonials)
      .values(testimonial)
      .returning();
    return newTestimonial;
  }
  
  async getTestimonials(): Promise<Testimonial[]> {
    return db.select()
      .from(testimonials)
      .orderBy(testimonials.createdAt);
  }
  
  async getFeaturedTestimonials(): Promise<Testimonial[]> {
    return db.select()
      .from(testimonials)
      .where(eq(testimonials.featured, true))
      .orderBy(testimonials.createdAt);
  }
  
  async getTestimonialById(id: number): Promise<Testimonial | undefined> {
    const [testimonial] = await db
      .select()
      .from(testimonials)
      .where(eq(testimonials.id, id));
    return testimonial;
  }
}

export const storage = new DatabaseStorage();
