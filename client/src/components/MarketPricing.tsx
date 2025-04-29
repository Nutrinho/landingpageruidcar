import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function MarketPricing() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  
  const marketPrices = [
    {
      category: "Carros Linha Leve/Popular",
      description: "Hatch, Sedans Compactos",
      price: "R$ 250,00",
      time: "5 minutos"
    },
    {
      category: "Carros Linha Média/Pesada",
      description: "Picapes, SUVs, Vans",
      price: "R$ 350,00",
      time: "5 minutos"
    },
    {
      category: "Carros Importados/Premium",
      description: "BMW, Mercedes, Ferrari",
      price: "R$ 700,00+",
      time: "5 minutos"
    }
  ];

  return (
    <section id="pricing" className="py-16 bg-white" ref={sectionRef}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Preços de Mercado para Diagnósticos</h2>
          <p className="section-subtitle">
            Saiba quanto as oficinas estão cobrando por diagnósticos precisos com tecnologia avançada.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="overflow-hidden rounded-xl shadow-lg border border-gray-100"
        >
          <Table>
            <TableHeader className="bg-neutral-light">
              <TableRow>
                <TableHead className="text-left text-sm font-semibold text-secondary uppercase tracking-wider">
                  Categoria de Veículo
                </TableHead>
                <TableHead className="text-right text-sm font-semibold text-secondary uppercase tracking-wider">
                  Valor Médio
                </TableHead>
                <TableHead className="text-right text-sm font-semibold text-secondary uppercase tracking-wider">
                  Tempo de Diagnóstico
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {marketPrices.map((item, index) => (
                <TableRow key={index} className="hover:bg-neutral-light/30 transition-colors">
                  <TableCell className="whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="ml-0">
                        <div className="text-sm font-medium text-secondary">{item.category}</div>
                        <div className="text-sm text-secondary/70">{item.description}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-right text-sm font-bold text-primary">
                    {item.price}
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-right text-sm text-secondary">
                    {item.time}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 p-6 bg-neutral-light rounded-lg"
        >
          <p className="text-secondary/80 italic">
            <span className="font-semibold">Nota:</span> Os valores são baseados em pesquisas de mercado e podem variar de acordo com a região e o posicionamento do estabelecimento. O diagnóstico com RuidCar é significativamente mais rápido e preciso que métodos tradicionais, o que justifica o valor premium cobrado pelo serviço.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
