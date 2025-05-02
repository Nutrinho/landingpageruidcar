import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { apiRequest } from "@/lib/queryClient";
import type { CountryData } from 'react-phone-input-2';
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

// Esquema de validação do formulário
const contactFormSchema = z.object({
  fullName: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  company: z.string().min(1, "Nome da empresa é obrigatório"),
  email: z.string().email("Email inválido"),
  whatsapp: z.string().min(8, "WhatsApp deve ter pelo menos 8 dígitos"),
  country: z.string().optional(),
  businessType: z.string(),
  message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres")
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactForm() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const { toast } = useToast();
  const { i18n, t } = useTranslation();
  const [isBrazil, setIsBrazil] = useState(true);
  
  // Detecção de país com base no idioma selecionado
  useEffect(() => {
    if (typeof window !== 'undefined' && window.navigator) {
      // Usar idioma atual do i18n como base e cair para o idioma do navegador
      const currentLang = (i18n.language || '').toLowerCase();
      console.log('Idioma atual (ContactForm):', currentLang);
      
      // Se o idioma é português, considera como Brasil
      const fromBrazil = currentLang.startsWith('pt') || currentLang.includes('br');
      console.log('É do Brasil?', fromBrazil);
      
      setIsBrazil(fromBrazil);
    }
  }, [i18n.language]);
  
  // Dados de contato com base na localização
  const contactInfo = {
    brazil: {
      whatsapp: "(49) 9 9999-2055",
      whatsappLink: "https://wa.me/554999992055",
      email: "comercial@ruidcar.com.br",
      address: "Lebón Régis, SC - Brasil"
    },
    international: {
      whatsapp: "+55 49 8886-2954",
      whatsappLink: "https://wa.me/5549988862954",
      email: "vendas@ruidcar.com.br",
      address: "Lebón Régis, SC - Brasil"
    }
  };
  
  // Configurar informações com base na localização
  const info = isBrazil ? contactInfo.brazil : contactInfo.international;

  // Mutation para salvar mensagem de contato
  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return apiRequest('/api/contact', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      toast({
        title: "Mensagem enviada com sucesso!",
        description: "Entraremos em contato em breve.",
      });
      reset();
    },
    onError: (error) => {
      toast({
        title: "Erro ao enviar mensagem",
        description: "Por favor, tente novamente mais tarde.",
        variant: "destructive",
      });
      console.error("Error submitting contact form:", error);
    },
  });
  
  // Formulário com validação zod
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      company: "",
      email: "",
      whatsapp: "",
      country: "br",
      businessType: "officina",
      message: ""
    }
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  return (
    <section id="contact" className="py-16 bg-gradient-to-br from-primary/5 to-neutral-light" ref={sectionRef}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">{t('contact.title')}</h2>
          <p className="section-subtitle">
            {t('contact.subtitle')}
          </p>
        </motion.div>
        
        <motion.div 
          className="bg-white rounded-xl shadow-lg overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-6 lg:p-8">
              <h3 className="text-xl font-semibold text-secondary mb-6">{t('contact.requestInfo')}</h3>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="full-name">{t('contact.form.fullName')}</Label>
                    <Input 
                      id="full-name"
                      {...register("fullName", { required: true })}
                      className={errors.fullName ? "border-red-500" : ""}
                    />
                  </div>
                  <div>
                    <Label htmlFor="company">{t('contact.form.company')}</Label>
                    <Input 
                      id="company"
                      {...register("company", { required: true })}
                      className={errors.company ? "border-red-500" : ""}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="email">{t('contact.form.email')}</Label>
                    <Input 
                      id="email"
                      type="email"
                      {...register("email", { 
                        required: true,
                        pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i 
                      })}
                      className={errors.email ? "border-red-500" : ""}
                    />
                  </div>
                  <div>
                    <Label htmlFor="whatsapp">{t('contact.form.whatsapp')}</Label>
                    <div className={errors.whatsapp ? "border-red-500 rounded phone-input-container" : "phone-input-container"}>
                      <PhoneInput
                        country={'br'}
                        inputProps={{
                          id: 'whatsapp',
                          name: 'whatsapp',
                          required: true,
                          placeholder: t('contact.form.whatsappPlaceholder')
                        }}
                        onChange={(value, countryData) => {
                          setValue('whatsapp', value);
                          setValue('country', (countryData as CountryData)?.countryCode || 'br');
                        }}
                        countryCodeEditable={false}
                        enableSearch={true}
                        disableSearchIcon={false}
                        searchPlaceholder={t('contact.form.searchCountry')}
                        searchNotFound={t('contact.form.countryNotFound')}
                        preferredCountries={['br', 'us', 'es', 'pt', 'ar', 'co', 'mx']}
                        inputClass="w-full"
                        containerClass="w-full"
                        dropdownClass="country-dropdown"
                      />
                    </div>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="business-type">{t('contact.form.businessType')}</Label>
                  <Select
                    defaultValue="officina"
                    onValueChange={(value) => register("businessType").onChange({ target: { value } })}
                  >
                    <SelectTrigger id="business-type">
                      <SelectValue placeholder={t('contact.form.businessTypePlaceholder')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="officina">{t('contact.form.businessTypes.workshop')}</SelectItem>
                      <SelectItem value="blindadora">{t('contact.form.businessTypes.armoringShop')}</SelectItem>
                      <SelectItem value="auto-center">{t('contact.form.businessTypes.autoCenter')}</SelectItem>
                      <SelectItem value="other">{t('contact.form.businessTypes.other')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="message">{t('contact.form.message')}</Label>
                  <Textarea 
                    id="message"
                    rows={4}
                    {...register("message", { required: true })}
                    className={errors.message ? "border-red-500" : ""}
                  />
                </div>
                
                <Button type="submit" className="w-full" disabled={contactMutation.isPending}>
                  {contactMutation.isPending ? t('contact.form.sending') : t('contact.form.submit')}
                </Button>
              </form>
            </div>
            
            <div className="bg-gradient-to-br from-primary/10 to-neutral-light p-6 lg:p-8">
              <h3 className="text-xl font-semibold text-secondary mb-6">{t('contact.contactInfo')}</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-secondary">Email</p>
                    <p className="text-sm text-secondary/80">{info.email}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <MessageSquare className="h-6 w-6 text-primary" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-secondary">WhatsApp</p>
                    <p className="text-sm text-secondary/80">{info.whatsapp}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-secondary">{t('contact.form.address', 'Endereço')}</p>
                    <p className="text-sm text-secondary/80">{info.address}</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <h4 className="text-lg font-medium text-secondary mb-4">{t('contact.callToAction')}</h4>
                <p className="text-secondary/80 mb-4">
                  {t('contact.demoText')}
                </p>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white" asChild>
                  <a href={info.whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2" />
                    {t('contact.whatsappCTA')}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
