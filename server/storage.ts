import { 
  users, 
  contactMessages, 
  roiCalculations, 
  testimonials,
  blogPosts,
  type User, 
  type InsertUser,
  type ContactMessage,
  type InsertContact,
  type RoiCalculation,
  type InsertCalculation,
  type Testimonial,
  type InsertTestimonial,
  type BlogPost,
  type InsertBlogPost
} from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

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
  
  // Blog
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  getBlogPosts(): Promise<BlogPost[]>;
  getPublishedBlogPosts(): Promise<BlogPost[]>;
  getFeaturedBlogPosts(): Promise<BlogPost[]>;
  getBlogPostById(id: number): Promise<BlogPost | undefined>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | undefined>;
  updateBlogPost(id: number, post: Partial<InsertBlogPost>): Promise<BlogPost>;
  deleteBlogPost(id: number): Promise<void>;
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
  
  // Blog
  async createBlogPost(post: InsertBlogPost): Promise<BlogPost> {
    const [newPost] = await db
      .insert(blogPosts)
      .values(post)
      .returning();
    return newPost;
  }
  
  async getBlogPosts(): Promise<BlogPost[]> {
    return db.select()
      .from(blogPosts)
      .orderBy(blogPosts.createdAt);
  }
  
  async getPublishedBlogPosts(): Promise<BlogPost[]> {
    return db.select()
      .from(blogPosts)
      .where(eq(blogPosts.published, true))
      .orderBy(blogPosts.publishedAt);
  }
  
  async getFeaturedBlogPosts(): Promise<BlogPost[]> {
    return db.select()
      .from(blogPosts)
      .where(and(
        eq(blogPosts.published, true),
        eq(blogPosts.featured, true)
      ))
      .orderBy(blogPosts.publishedAt);
  }
  
  async getBlogPostById(id: number): Promise<BlogPost | undefined> {
    const [post] = await db
      .select()
      .from(blogPosts)
      .where(eq(blogPosts.id, id));
    return post;
  }
  
  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    const [post] = await db
      .select()
      .from(blogPosts)
      .where(eq(blogPosts.slug, slug));
    return post;
  }
  
  async updateBlogPost(id: number, post: Partial<InsertBlogPost>): Promise<BlogPost> {
    const [updatedPost] = await db
      .update(blogPosts)
      .set({ ...post, updatedAt: new Date() })
      .where(eq(blogPosts.id, id))
      .returning();
    return updatedPost;
  }
  
  async deleteBlogPost(id: number): Promise<void> {
    await db
      .delete(blogPosts)
      .where(eq(blogPosts.id, id));
  }
}

export const storage = new DatabaseStorage();
