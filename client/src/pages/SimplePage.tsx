import { Link } from "wouter";

/**
 * Página ultra simplificada para garantir funcionamento em produção
 * Esta página não depende de nenhuma API ou recurso externo
 */
export default function SimplePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-card shadow-sm py-4">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-primary">RuidCar</div>
            <nav className="hidden md:flex space-x-6">
              <Link href="/">
                <a className="text-foreground hover:text-primary transition">Início</a>
              </Link>
              <Link href="/home">
                <a className="text-foreground hover:text-primary transition">Produtos</a>
              </Link>
              <Link href="/map">
                <a className="text-foreground hover:text-primary transition">Mapa</a>
              </Link>
              <Link href="/blog">
                <a className="text-foreground hover:text-primary transition">Blog</a>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-12 md:py-20 bg-gradient-to-b from-background to-muted">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              RuidCar: Diagnóstico de Ruídos
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
              A solução definitiva para a detecção de ruídos em veículos. 
              Tecnologia patenteada que transforma o diagnóstico automotivo.
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center mt-8">
              <a 
                href="https://wa.me/554999992055" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-md font-medium"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp BR: (49) 9 9999-2055
              </a>
              <a 
                href="https://wa.me/5549988862954" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-md font-medium"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Internacional: +55 49 8886-2954
              </a>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Sobre o RuidCar
              </h2>
              <p className="text-muted-foreground max-w-3xl mx-auto">
                O RuidCar é o equipamento definitivo para diagnóstico de ruídos automotivos, 
                permitindo identificar com precisão a fonte de problemas em veículos.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-background p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Diagnóstico Preciso</h3>
                <p className="text-muted-foreground">
                  Identifique com exatidão a origem dos ruídos em veículos, economizando tempo e recursos.
                </p>
              </div>
              <div className="bg-background p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Tecnologia Patenteada</h3>
                <p className="text-muted-foreground">
                  Solução única no mercado, com tecnologia exclusiva e patenteada.
                </p>
              </div>
              <div className="bg-background p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Suporte Especializado</h3>
                <p className="text-muted-foreground">
                  Conte com nossa equipe para treinamento e suporte técnico completo.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-8">Entre em Contato</h2>
            <div className="flex flex-col md:flex-row justify-center gap-6 max-w-2xl mx-auto">
              <div className="bg-card p-6 rounded-lg shadow-sm flex-1">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Brasil</h3>
                <p className="text-muted-foreground mb-3">
                  WhatsApp: (49) 9 9999-2055<br />
                  Email: comercial@ruidcar.com.br
                </p>
                <a 
                  href="https://wa.me/554999992055" 
                  className="inline-block bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md text-sm font-medium"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contato BR
                </a>
              </div>
              <div className="bg-card p-6 rounded-lg shadow-sm flex-1">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Internacional</h3>
                <p className="text-muted-foreground mb-3">
                  WhatsApp: +55 49 8886-2954<br />
                  Email: international@ruidcar.com.br
                </p>
                <a 
                  href="https://wa.me/5549988862954" 
                  className="inline-block bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md text-sm font-medium"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contato Internacional
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-card py-8 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="text-xl font-bold text-primary mb-4">RuidCar</div>
            <p className="text-muted-foreground text-sm">
              &copy; {new Date().getFullYear()} RuidCar. Todos os direitos reservados.<br />
              Lebón Régis, SC - Brasil
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}