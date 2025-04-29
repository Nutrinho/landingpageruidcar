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
    <section id="calculator" className="py-16 bg-neutral-light" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Calculadora de ROI</h2>
          <p className="section-subtitle">
            Descubra o potencial de faturamento que o RuidCar pode trazer para o seu negócio.
          </p>
        </motion.div>
        
        <Card className="bg-white rounded-xl shadow-lg overflow-hidden">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              {/* Calculator inputs - 2 columns */}
              <div className="p-6 lg:p-8 lg:col-span-2 border-b lg:border-b-0 lg:border-r border-gray-100">
                <h3 className="text-xl font-semibold text-secondary mb-6">Insira seus dados</h3>
                
                <form className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="business-type">Tipo de estabelecimento</Label>
                      <Select
                        value={businessType}
                        onValueChange={setBusinessType}
                      >
                        <SelectTrigger id="business-type" className="mt-1">
                          <SelectValue placeholder="Tipo de estabelecimento" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="officina">Oficina Mecânica</SelectItem>
                          <SelectItem value="blindadora">Blindadora</SelectItem>
                          <SelectItem value="auto-center">Auto Center</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label htmlFor="monthly-services">Atendimentos mensais</Label>
                      <Input
                        id="monthly-services"
                        type="number"
                        min={1}
                        value={monthlyServices}
                        onChange={(e) => setMonthlyServices(parseInt(e.target.value) || 1)}
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="average-ticket">Ticket médio atual (R$)</Label>
                      <Input
                        id="average-ticket"
                        type="number"
                        min={1}
                        value={averageTicket}
                        onChange={(e) => setAverageTicket(parseInt(e.target.value) || 1)}
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <div className="flex justify-between">
                        <Label htmlFor="noise-percent">% de clientes com problemas de ruído</Label>
                        <span className="text-primary font-medium">{noisePercent}%</span>
                      </div>
                      <input
                        id="noise-percent"
                        type="range"
                        min={10}
                        max={50}
                        value={noisePercent}
                        onChange={(e) => setNoisePercent(parseInt(e.target.value))}
                        className="mt-2 block w-full"
                      />
                    </div>
                    
                    <div>
                      <div className="flex justify-between">
                        <Label htmlFor="diagnosis-value">Valor médio do diagnóstico (R$)</Label>
                        <span className="text-primary font-medium">{diagnosisValue}</span>
                      </div>
                      <input
                        id="diagnosis-value"
                        type="range"
                        min={200}
                        max={700}
                        step={50}
                        value={diagnosisValue}
                        onChange={(e) => setDiagnosisValue(parseInt(e.target.value))}
                        className="mt-2 block w-full"
                      />
                    </div>
                  </div>
                </form>
              </div>
              
              {/* Calculator results - 3 columns */}
              <div className="p-6 lg:p-8 lg:col-span-3 bg-white">
                <h3 className="text-xl font-semibold text-secondary mb-6">Resultados</h3>
                
                {/* Results cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  <div className="bg-neutral-light p-4 rounded-lg">
                    <p className="text-sm text-secondary mb-1">Diagnósticos mensais</p>
                    <p className="text-2xl font-bold text-primary">
                      {results.diagnosticsCount}
                    </p>
                  </div>
                  <div className="bg-neutral-light p-4 rounded-lg">
                    <p className="text-sm text-secondary mb-1">Receita com diagnósticos</p>
                    <p className="text-2xl font-bold text-primary">
                      {`R$ ${results.diagnosisRevenue.toLocaleString('pt-BR')}`}
                    </p>
                  </div>
                  <div className="bg-neutral-light p-4 rounded-lg">
                    <p className="text-sm text-secondary mb-1">Serviços adicionais</p>
                    <p className="text-2xl font-bold text-primary">
                      {`R$ ${results.additionalServicesRevenue.toLocaleString('pt-BR')}`}
                    </p>
                  </div>
                </div>
                
                {/* Chart and ROI period */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis 
                            tickFormatter={(value) => 
                              `R$ ${(value / 1000).toFixed(0)}k`
                            }
                          />
                          <Tooltip 
                            formatter={(value: number) => 
                              [`R$ ${value.toLocaleString('pt-BR')}`, 'Valor']
                            } 
                          />
                          <Bar dataKey="value" fill="#8884d8" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-5 rounded-lg">
                    <h4 className="text-lg font-semibold text-secondary mb-2">
                      Retorno do investimento
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-secondary mb-1">Faturamento adicional mensal</p>
                        <p className="text-2xl font-bold text-primary">
                          {`R$ ${results.totalAdditionalRevenue.toLocaleString('pt-BR')}`}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-secondary mb-1">ROI estimado</p>
                        <p className="text-2xl font-bold text-green-500">
                          {results.roiPeriod}
                        </p>
                      </div>
                      
                      {/* Email input para salvar cálculo */}
                      {showEmailInput ? (
                        <div className="space-y-2">
                          <Label htmlFor="email">Seu email para receber os resultados</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="seu-email@exemplo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1"
                          />
                          <div className="grid grid-cols-2 gap-2 mt-2">
                            <Button 
                              variant="outline" 
                              onClick={() => setShowEmailInput(false)}
                              disabled={saveCalculationMutation.isPending}
                            >
                              Cancelar
                            </Button>
                            <Button 
                              onClick={saveCalculation}
                              disabled={saveCalculationMutation.isPending}
                            >
                              {saveCalculationMutation.isPending ? "Enviando..." : "Enviar"}
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 gap-2">
                          <Button 
                            className="w-full"
                            onClick={saveCalculation}
                            disabled={saveCalculationMutation.isPending}
                          >
                            {saveCalculationMutation.isPending ? "Salvando..." : "Salvar resultados"}
                          </Button>
                          <Button className="w-full" variant="secondary" asChild>
                            <a href="#contact">
                              Solicitar orçamento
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
