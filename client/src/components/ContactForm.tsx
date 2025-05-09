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
import { detectUserLocation, getContactInfoForLocation } from '@/lib/locationDetector';
import { detectCountryByIP, getWhatsAppInfoByCountry } from '@/lib/ipGeoLocation';

// Esquema de validação do formulário
const contactFormSchema = z.object({
  fullName: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  company: z.string().min(1, "Nome da empresa é obrigatório"),
  email: z.string().email("Email inválido"),
  whatsapp: z.string().min(8, "WhatsApp deve ter pelo menos 8 dígitos"),
  city: z.string().min(2, "Cidade é obrigatória"),
  state: z.string().min(2, "Estado é obrigatório"),
  country: z.string().optional(),
  businessType: z.string(),
  message: z.string().min(1, "Mensagem é obrigatória").min(10, "Mensagem deve ter pelo menos 10 caracteres")
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactForm() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const { toast } = useToast();
  const { i18n, t } = useTranslation();
  const [isBrazil, setIsBrazil] = useState(true);
  
  // Detecta a localização do usuário usando nossa biblioteca especializada
  useEffect(() => {
    const detectLocation = async () => {
      if (typeof window !== 'undefined' && window.navigator) {
        // 1. Primeiro tenta usar o idioma do i18n
        const currentLang = (i18n.language || '').toLowerCase();
        console.log('Idioma atual i18n (ContactForm):', currentLang);
        
        if (currentLang && (currentLang.startsWith('pt') || currentLang.includes('br'))) {
          console.log('Brasileiro detectado via i18n:', true);
          setIsBrazil(true);
          return;
        }
        
        if (currentLang && currentLang.startsWith('es')) {
          console.log('Idioma espanhol detectado via i18n - internacional:', true);
          setIsBrazil(false);
          return;
        }
        
        // 2. Tenta através da detecção de IP (mais preciso)
        try {
          const countryCode = await detectCountryByIP();
          console.log('IP Geolocation - Country Code:', countryCode);
          
          if (countryCode) {
            const isBR = countryCode === 'BR';
            console.log('Brasil detectado via IP:', isBR);
            setIsBrazil(isBR);
            return;
          }
        } catch (error) {
          console.error('Erro na detecção por IP:', error);
        }
        
        // 3. Fallback para detecção baseada no navegador
        const locationInfo = detectUserLocation();
        console.log('Informações de localização do navegador:', locationInfo);
        setIsBrazil(locationInfo.fromBrazil);
      }
    };
    
    detectLocation();
  }, [i18n.language]);
  
  // Obter informações de contato baseadas na localização usando nossa biblioteca
  const info = getContactInfoForLocation(isBrazil);

  // Mutation para salvar mensagem de contato
  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      // Primeiro salvamos na nossa base de dados interna
      const response = await apiRequest('/api/contact', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      
      // Em seguida, também enviamos para o Coda
      try {
        // Mapeando os campos para o formato esperado pelo Coda
        // Usamos nomes em português para manter compatibilidade com a tabela do Coda
        const codaData = {
          nome: data.fullName,
          empresa: data.company,
          email: data.email,
          whatsapp: data.whatsapp,
          cidade: data.city,
          estado: data.state,
          tipoEmpresa: data.businessType === 'officina' ? 'Oficina Mecânica' :
                       data.businessType === 'blindadora' ? 'Blindadora' :
                       data.businessType === 'auto-center' ? 'Auto Center' : 'Outro',
          mensagem: data.message,
          origem: 'Site RuidCar - Formulário de Contato',
          dataEnvio: new Date().toLocaleString('pt-BR')
        };
        
        // Chamada à API do Coda
        const codaResponse = await fetch('/api/coda-send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(codaData)
        });
        
        if (!codaResponse.ok) {
          console.warn('Falha ao enviar dados para o Coda, mas os dados foram salvos no sistema interno');
        } else {
          console.log('Dados enviados com sucesso para o Coda');
        }
      } catch (codaError) {
        console.error('Erro ao tentar enviar para o Coda:', codaError);
        // Não falharemos a mutation principal se o Coda falhar
      }
      
      return response;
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
      city: "",
      state: "",
      country: "br",
      businessType: "officina",
      message: ""
    }
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  return (
    <section id="contact" className="py-16 bg-muted" ref={sectionRef}>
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
          className="bg-card rounded-xl shadow-lg overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-6 lg:p-8">
              <h3 className="text-xl font-semibold text-card-foreground mb-6">{t('contact.requestInfo')}</h3>
              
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
                        autoFormat={false}
                        disableCountryCode={true}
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
                
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="city">{t('contact.form.city', 'Cidade')}</Label>
                    <Input 
                      id="city"
                      {...register("city", { required: true })}
                      className={errors.city ? "border-red-500" : ""}
                      placeholder={t('contact.form.cityPlaceholder', 'Ex: São Paulo')}
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">{t('contact.form.state', 'Estado')}</Label>
                    <Input 
                      id="state"
                      {...register("state", { required: true })}
                      className={errors.state ? "border-red-500" : ""}
                      placeholder={t('contact.form.statePlaceholder', 'Ex: SP')}
                    />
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
            
            <div className="bg-accent/50 p-6 lg:p-8">
              <h3 className="text-xl font-semibold text-card-foreground mb-6">{t('contact.contactInfo')}</h3>
              
              <div className="space-y-6">
                <div id="email-tab" className="flex items-start">
                  <div className="flex-shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-foreground">Email</p>
                    <p className="text-sm text-muted-foreground">{info.email}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <MessageSquare className="h-6 w-6 text-primary" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-foreground">WhatsApp</p>
                    <p className="text-sm text-muted-foreground wpp-text">
                      WhatsApp: <a id="wpp-link" href={info.whatsappLink} target="_blank" rel="noopener noreferrer">{info.whatsapp}</a>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-foreground">{t('contact.form.address', 'Endereço')}</p>
                    <p className="text-sm text-muted-foreground">{info.address}</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <h4 className="text-lg font-medium text-foreground mb-4">{t('contact.callToAction')}</h4>
                <p className="text-muted-foreground mb-4">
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
