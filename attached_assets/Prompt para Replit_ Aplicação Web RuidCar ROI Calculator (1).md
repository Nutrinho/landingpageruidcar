# Prompt para Replit: Aplicação Web RuidCar ROI Calculator

## Objetivo do Projeto

Desenvolver uma aplicação web moderna, interativa e visualmente impressionante para demonstrar o potencial de faturamento que o equipamento RuidCar pode proporcionar para oficinas mecânicas, blindadoras e auto centers. A aplicação deve focar em mostrar como o RuidCar pode transformar o faturamento do negócio através de dados reais, estatísticas e uma calculadora interativa de ROI.

## Público-Alvo

- Proprietários de oficinas mecânicas
- Donos de empresas de blindagem automotiva
- Gestores de auto centers e centros automotivos

## Requisitos Técnicos

### Stack Tecnológica Recomendada

Para criar um front-end "de tirar o fôlego" com fluidez e performance, recomendo:

- **Frontend**: React.js com Next.js
  - Styled Components ou Tailwind CSS para estilização
  - Framer Motion para animações fluidas
  - Chart.js ou D3.js para visualizações de dados e gráficos
  - Three.js para possíveis elementos 3D (opcional)

- **Hospedagem**: Configurar para deploy direto do Replit

### Paleta de Cores

Baseada na identidade visual da RuidCar:
- Laranja principal: #FF5F00 (da logo)
- Cinza escuro: #4A4A4A (da logo)
- Preto: #000000 (para equipamentos)
- Vermelho: #FF0000 (detalhes do equipamento)
- Branco: #FFFFFF (para contraste)
- Tons de cinza para elementos secundários

## Funcionalidades Principais

### 1. Dashboard Principal

- **Hero Section**: Apresentação impactante do RuidCar com imagens de alta qualidade do equipamento
- **Vídeo Demonstrativo**: Espaço para incorporar vídeo do equipamento em funcionamento (placeholder)
- **Estatísticas Destacadas**: Mostrar dados de aumento de faturamento (200%) e alcance nas redes sociais

### 2. Calculadora de ROI Interativa

- **Entrada de Dados**:
  - Tipo de estabelecimento (oficina, blindadora, auto center)
  - Número médio de atendimentos mensais
  - Ticket médio atual
  - Percentual estimado de diagnósticos com problemas de ruído (slider)

- **Resultados Calculados**:
  - Potencial de novos atendimentos com RuidCar
  - Faturamento adicional estimado com diagnósticos
  - Faturamento adicional com serviços decorrentes
  - Tempo estimado para retorno do investimento
  - Gráfico comparativo antes/depois

### 3. Tabela de Preços de Mercado

Exibir os preços médios que oficinas cobram por diagnósticos:
- Carros linha leve/popular: R$250,00
- Carros linha média/pesada (picapes, SUVs, vans): R$350,00
- Carros importados (BMW, Mercedes, Ferrari): R$700,00+

### 4. Casos de Sucesso

- Seção para mostrar exemplos reais:
  - "Clientes no Brasil faturam mais de R$40.000,00 mensais apenas com diagnósticos"
  - "Aumento médio de 200% no faturamento geral após aquisição do equipamento"
  - Espaço para depoimentos (placeholders)

### 5. Especificações Técnicas

- Apresentação visual e interativa das especificações do equipamento
- Galeria de imagens das partes do RuidCar (osciladoras, cavaletes, painel)
- Informações técnicas baseadas na literatura fornecida

### 6. Formulário de Contato

- Formulário para solicitação de mais informações
- Opção para agendamento de demonstração

## Design e UX

### Elementos Visuais

- **Animações**: Transições suaves entre seções
- **Scroll Animations**: Elementos que aparecem conforme o usuário rola a página
- **Interatividade**: Elementos que respondem ao hover e cliques
- **Responsividade**: Design adaptável a todos os dispositivos (mobile, tablet, desktop)

### Elementos Específicos

1. **Modelo 3D Interativo**: Representação do equipamento RuidCar que o usuário pode girar e examinar (opcional)
2. **Gráficos Animados**: Visualizações de dados que se constroem à medida que o usuário navega
3. **Calculadora Visual**: Interface intuitiva para cálculos de ROI com resultados visuais
4. **Timeline**: Mostrar a evolução do faturamento ao longo do tempo após aquisição do RuidCar

## Conteúdo e Dados

### Textos Principais

- **Headline Principal**: "Transforme sua oficina com o RuidCar: Diagnósticos precisos, Faturamento multiplicado"
- **Subtítulo**: "A tecnologia que já aumentou o faturamento de oficinas em mais de 200%"
- **Chamadas para Ação**: "Calcule seu potencial de faturamento", "Solicite uma demonstração"

### Dados para Cálculos

- Média de diagnósticos por mês: 20-30 (valor sugerido)
- Taxa de conversão de diagnóstico para serviço: 90% (baseado em dados reais)
- Valor médio de serviços adicionais identificados: R$800,00 (valor sugerido)
- Tempo médio de diagnóstico com RuidCar: 5 minutos (vs. 30-60 minutos pelos métodos tradicionais)

## Instruções de Implementação

1. **Estrutura de Arquivos**:
   - Organizar componentes de forma modular
   - Separar lógica de negócio da interface
   - Criar hooks personalizados para cálculos complexos

2. **Otimizações**:
   - Lazy loading para imagens e componentes pesados
   - Otimização de assets (imagens comprimidas, código minificado)
   - Implementar cache para cálculos repetitivos

3. **Acessibilidade**:
   - Garantir contraste adequado (especialmente com as cores laranja e cinza)
   - Textos alternativos para imagens
   - Navegação por teclado

## Recursos Adicionais

### Imagens Fornecidas
- Logo RuidCar (cores principais: laranja e cinza)
- Osciladoras (equipamento principal)
- Cavaletes de apoio
- Painel elétrico

### Dados Técnicos
- Utilizar informações da literatura técnica fornecida
- Destacar capacidade de suportar veículos de até 3.000 kg
- Enfatizar a rapidez do diagnóstico (menos de 5 minutos)

## Entregáveis Esperados

1. Código-fonte completo da aplicação no Replit
2. README com instruções de uso e personalização
3. Aplicação funcional e responsiva
4. Calculadora de ROI interativa funcionando corretamente

## Observações Finais

- A aplicação deve ser visualmente impressionante, com foco na experiência do usuário
- O objetivo principal é demonstrar o potencial de retorno financeiro do RuidCar
- Não incluir preços do equipamento, apenas os valores que podem ser cobrados pelos serviços
- Utilizar as cores da logo (laranja e cinza) como base para o design
- Garantir que a aplicação seja rápida e fluida, mesmo com elementos visuais complexos
