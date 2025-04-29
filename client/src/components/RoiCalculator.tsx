import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { calculateROI } from "@/lib/calculator";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export interface ROICalculationResult {
  diagnosticsCount: number;
  diagnosisRevenue: number;
  additionalServicesRevenue: number;
  totalAdditionalRevenue: number;
  currentRevenue: number;
  totalNewRevenue: number;
  roiPeriod: string;
}

export default function RoiCalculator() {
  const [businessType, setBusinessType] = useState("officina");
  const [monthlyServices, setMonthlyServices] = useState(30);
  const [averageTicket, setAverageTicket] = useState(500);
  const [noisePercent, setNoisePercent] = useState(30);
  const [diagnosisValue, setDiagnosisValue] = useState(350);
  const [email, setEmail] = useState("");
  const [showEmailInput, setShowEmailInput] = useState(false);
  
  const [results, setResults] = useState<ROICalculationResult>({
    diagnosticsCount: 0,
    diagnosisRevenue: 0,
    additionalServicesRevenue: 0,
    totalAdditionalRevenue: 0,
    currentRevenue: 0,
    totalNewRevenue: 0,
    roiPeriod: ""
  });

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const { toast } = useToast();

  // Mutation para salvar o cálculo no banco de dados
  const saveCalculationMutation = useMutation({
    mutationFn: async (data: {
      services: number;
      ticket: number;
      noisePercent: number;
      diagnosisValue: number;
      result: ROICalculationResult;
      email?: string;
    }) => {
      return apiRequest('/api/roi-calculator', {
        method: 'POST',
        body: JSON.stringify(data)
      });
    },
    onSuccess: () => {
      toast({
        title: "Cálculo salvo com sucesso!",
        description: "Enviamos os resultados para o seu email.",
        variant: "default",
      });
      setShowEmailInput(false);
      setEmail("");
    },
    onError: (error) => {
      toast({
        title: "Erro ao salvar cálculo",
        description: "Ocorreu um erro ao salvar seu cálculo. Tente novamente.",
        variant: "destructive",
      });
      console.error("Error saving calculation:", error);
    },
  });

  // Função para salvar o cálculo
  const saveCalculation = () => {
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      saveCalculationMutation.mutate({
        services: monthlyServices,
        ticket: averageTicket,
        noisePercent,
        diagnosisValue,
        result: results,
        email
      });
    } else if (showEmailInput) {
      toast({
        title: "Email inválido",
        description: "Por favor, insira um email válido para receber os resultados.",
        variant: "destructive",
      });
    } else {
      setShowEmailInput(true);
    }
  };

  useEffect(() => {
    const result = calculateROI({
      services: monthlyServices,
      ticket: averageTicket,
      noisePercent,
      diagnosisValue
    });
    setResults(result);
  }, [monthlyServices, averageTicket, noisePercent, diagnosisValue]);

  const chartData = [
    {
      name: 'Faturamento Atual',
      value: results.currentRevenue,
      fill: 'hsl(var(--secondary))'
    },
    {
      name: 'Faturamento com RuidCar',
      value: results.totalNewRevenue,
      fill: 'hsl(var(--primary))'
    }
  ];

  return (
    <section id="calculator" className="py-20 bg-gradient-to-b from-white to-neutral-light" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Background decorative elements */}
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/5 rounded-full filter blur-3xl opacity-70"></div>
        <div className="absolute top-1/2 -right-10 w-32 h-32 bg-primary/10 rounded-full filter blur-2xl opacity-50"></div>
        
        <motion.div 
          className="text-center mb-16 relative"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block mb-2 bg-primary/10 text-primary font-medium rounded-full px-4 py-1 text-sm">
            ROI Estimado
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Calculadora de Retorno</h2>
          <p className="text-xl text-secondary/80 max-w-2xl mx-auto">
            Descubra o potencial de faturamento adicional que o RuidCar pode trazer para o seu negócio.
          </p>
        </motion.div>
        
        <Card className="bg-white rounded-2xl shadow-xl overflow-hidden border-0">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              {/* Calculator inputs - 2 columns */}
              <div className="p-8 lg:col-span-2 border-b lg:border-b-0 lg:border-r border-gray-100 bg-gradient-to-br from-white to-neutral-50">
                <h3 className="text-2xl font-semibold text-primary mb-8 flex items-center">
                  <span className="inline-flex justify-center items-center w-8 h-8 rounded-full bg-primary/10 text-primary mr-3 text-lg">1</span>
                  Dados do seu negócio
                </h3>
                
                <form className="space-y-8">
                  <div className="space-y-6">
                    <div className="transition-all duration-200 hover:translate-y-[-2px]">
                      <Label htmlFor="business-type" className="text-base font-medium">Tipo de estabelecimento</Label>
                      <Select
                        value={businessType}
                        onValueChange={setBusinessType}
                      >
                        <SelectTrigger id="business-type" className="mt-2 border-gray-300 shadow-sm h-12">
                          <SelectValue placeholder="Tipo de estabelecimento" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="officina">Oficina Mecânica</SelectItem>
                          <SelectItem value="blindadora">Blindadora</SelectItem>
                          <SelectItem value="auto-center">Auto Center</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="transition-all duration-200 hover:translate-y-[-2px]">
                      <Label htmlFor="monthly-services" className="text-base font-medium">Atendimentos mensais</Label>
                      <Input
                        id="monthly-services"
                        type="number"
                        min={1}
                        value={monthlyServices}
                        onChange={(e) => setMonthlyServices(parseInt(e.target.value) || 1)}
                        className="mt-2 border-gray-300 shadow-sm h-12"
                      />
                    </div>
                    
                    <div className="transition-all duration-200 hover:translate-y-[-2px]">
                      <Label htmlFor="average-ticket" className="text-base font-medium">Ticket médio atual (R$)</Label>
                      <Input
                        id="average-ticket"
                        type="number"
                        min={1}
                        value={averageTicket}
                        onChange={(e) => setAverageTicket(parseInt(e.target.value) || 1)}
                        className="mt-2 border-gray-300 shadow-sm h-12"
                      />
                    </div>
                    
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 transition-all duration-200 hover:shadow-md">
                      <div className="flex justify-between mb-2">
                        <Label htmlFor="noise-percent" className="text-base font-medium">% de clientes com problemas de ruído</Label>
                        <span className="text-primary font-bold bg-primary/10 px-2 py-0.5 rounded-md">{noisePercent}%</span>
                      </div>
                      <input
                        id="noise-percent"
                        type="range"
                        min={10}
                        max={50}
                        value={noisePercent}
                        onChange={(e) => setNoisePercent(parseInt(e.target.value))}
                        className="mt-2 block w-full accent-primary h-2 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between mt-1 text-xs text-gray-500">
                        <span>10%</span>
                        <span>30%</span>
                        <span>50%</span>
                      </div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 transition-all duration-200 hover:shadow-md">
                      <div className="flex justify-between mb-2">
                        <Label htmlFor="diagnosis-value" className="text-base font-medium">Valor médio do diagnóstico (R$)</Label>
                        <span className="text-primary font-bold bg-primary/10 px-2 py-0.5 rounded-md">R$ {diagnosisValue}</span>
                      </div>
                      <input
                        id="diagnosis-value"
                        type="range"
                        min={200}
                        max={700}
                        step={50}
                        value={diagnosisValue}
                        onChange={(e) => setDiagnosisValue(parseInt(e.target.value))}
                        className="mt-2 block w-full accent-primary h-2 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between mt-1 text-xs text-gray-500">
                        <span>R$ 200</span>
                        <span>R$ 450</span>
                        <span>R$ 700</span>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
              
              {/* Calculator results - 3 columns */}
              <div className="p-8 lg:col-span-3 bg-white">
                <h3 className="text-2xl font-semibold text-primary mb-8 flex items-center">
                  <span className="inline-flex justify-center items-center w-8 h-8 rounded-full bg-primary/10 text-primary mr-3 text-lg">2</span>
                  Seu potencial de receita
                </h3>
                
                {/* Results cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 p-5 rounded-xl shadow-sm border border-blue-100 flex flex-col">
                    <p className="text-sm text-blue-800/80 mb-2 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 opacity-70"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                      Diagnósticos mensais
                    </p>
                    <p className="text-3xl font-bold text-blue-700 mt-auto">
                      {results.diagnosticsCount}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100/50 p-5 rounded-xl shadow-sm border border-green-100 flex flex-col">
                    <p className="text-sm text-green-800/80 mb-2 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 opacity-70"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                      Receita diagnósticos
                    </p>
                    <p className="text-3xl font-bold text-green-600 mt-auto">
                      {`R$ ${results.diagnosisRevenue.toLocaleString('pt-BR')}`}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 p-5 rounded-xl shadow-sm border border-purple-100 flex flex-col">
                    <p className="text-sm text-purple-800/80 mb-2 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 opacity-70"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                      Serviços adicionais
                    </p>
                    <p className="text-3xl font-bold text-purple-600 mt-auto">
                      {`R$ ${results.additionalServicesRevenue.toLocaleString('pt-BR')}`}
                    </p>
                  </div>
                </div>
                
                {/* Chart and ROI period */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                    <h4 className="text-lg font-semibold text-gray-700 mb-3 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-primary"><path d="M3 3v18h18"></path><path d="m19 9-5 5-4-4-3 3"></path></svg>
                      Comparativo de faturamento
                    </h4>
                    <div className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 10 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                          <XAxis 
                            dataKey="name" 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#555', fontSize: 12 }}
                          />
                          <YAxis 
                            tickFormatter={(value) => 
                              `R$ ${(value / 1000).toFixed(0)}k`
                            }
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#777', fontSize: 12 }}
                          />
                          <Tooltip 
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                            formatter={(value: number) => 
                              [`R$ ${value.toLocaleString('pt-BR')}`, 'Valor']
                            } 
                            cursor={{ fill: 'rgba(0,0,0,0.05)' }}
                          />
                          <Bar 
                            dataKey="value" 
                            radius={[4, 4, 0, 0]}
                            maxBarSize={80}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 relative">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-blue-500 to-green-500"></div>
                    <h4 className="text-xl font-bold text-secondary mb-5 flex items-center">
                      <span className="inline-flex justify-center items-center w-8 h-8 rounded-full bg-primary/10 text-primary mr-3 text-base">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                      </span>
                      Retorno do Investimento
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 transition-all duration-300 hover:shadow-md hover:bg-gray-100/50">
                        <p className="text-sm text-gray-600 mb-2 flex items-center font-medium">
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-blue-500"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                          Faturamento adicional
                        </p>
                        <p className="text-3xl font-bold text-primary">
                          {`R$ ${results.totalAdditionalRevenue.toLocaleString('pt-BR')}`}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">mensal</p>
                      </div>
                      
                      <div className="bg-green-50 p-4 rounded-lg border border-green-100 transition-all duration-300 hover:shadow-md hover:bg-green-100/50">
                        <p className="text-sm text-gray-700 mb-2 flex items-center font-medium">
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-green-500"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
                          ROI estimado
                        </p>
                        <p className="text-3xl font-bold text-green-600">
                          {results.roiPeriod}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">retorno do investimento</p>
                      </div>
                    </div>
                    
                    <div className="pt-3 border-t border-gray-100">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-sm font-semibold text-gray-700">Gostou do resultado?</p>
                        <div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                          Aumento de {Math.round((results.totalNewRevenue / results.currentRevenue - 1) * 100)}% no faturamento
                        </div>
                      </div>
                      
                      {/* Email input para salvar cálculo */}
                      {showEmailInput ? (
                        <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                          <Label htmlFor="email" className="text-sm font-medium text-gray-700">Seu email para receber os resultados</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="seu-email@exemplo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="border-gray-300"
                          />
                          <div className="grid grid-cols-2 gap-3 mt-3">
                            <Button 
                              variant="outline" 
                              onClick={() => setShowEmailInput(false)}
                              disabled={saveCalculationMutation.isPending}
                              className="bg-white hover:bg-gray-50"
                            >
                              Cancelar
                            </Button>
                            <Button 
                              onClick={saveCalculation}
                              disabled={saveCalculationMutation.isPending}
                              className="bg-primary hover:bg-primary/90"
                            >
                              {saveCalculationMutation.isPending ? "Enviando..." : "Enviar"}
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <Button 
                            className="w-full h-12 text-base font-medium bg-primary hover:bg-primary/90 group"
                            onClick={saveCalculation}
                            disabled={saveCalculationMutation.isPending}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 group-hover:animate-pulse"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                            {saveCalculationMutation.isPending ? "Salvando..." : "Receber resultados por email"}
                          </Button>
                          <Button className="w-full h-12 text-base font-medium bg-white border-2 border-primary text-primary hover:bg-primary/5 group" asChild>
                            <a href="#contact">
                              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 group-hover:animate-pulse"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                              Falar com consultor
                            </a>
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
