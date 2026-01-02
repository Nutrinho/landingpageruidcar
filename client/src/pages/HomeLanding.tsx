import { useEffect, useState, useRef } from 'react';
import '../styles/home-landing.css';

import ruidcarComCarro from '@assets/fotos/ruidcar_com_carro.png';
import kitCompleto from '@assets/fotos/Ruidcar padrão CONTINENTAL!.jpg';
import treinamento from '@assets/fotos/2.jpg';
import garantia from '@assets/fotos/1.jpg';
import logoRuidcar from '@assets/ruidcar-images/logo-ruidcar.png';

export default function HomeLanding() {
  const [activeTab, setActiveTab] = useState('kit-completo');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    oficina: '',
    cidade: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    if (name === 'whatsapp') {
      let formatted = value.replace(/\D/g, '');
      if (formatted.length <= 11) {
        if (formatted.length > 6) {
          formatted = formatted.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, '($1) $2-$3');
        } else if (formatted.length > 2) {
          formatted = formatted.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
        } else if (formatted.length > 0) {
          formatted = formatted.replace(/^(\d{0,2})/, '($1');
        }
      }
      setFormData(prev => ({ ...prev, [name]: formatted }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isSubmitting) return;
    
    if (formData.nome.length < 3) {
      alert('Por favor, insira seu nome completo.');
      return;
    }
    if (formData.whatsapp.replace(/\D/g, '').length < 10) {
      alert('Por favor, insira um número de WhatsApp válido.');
      return;
    }
    if (formData.oficina.length < 2) {
      alert('Por favor, insira o nome da sua oficina.');
      return;
    }
    if (formData.cidade.length < 3) {
      alert('Por favor, insira sua cidade e estado.');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: formData.nome,
          email: '',
          whatsapp: formData.whatsapp,
          company: formData.oficina,
          cidade: formData.cidade,
          estado: '',
          businessType: 'oficina',
          message: `Lead da página /home - Oficina: ${formData.oficina}, Cidade: ${formData.cidade}`,
        }),
      });
      
      if (response.ok) {
        setFormSubmitted(true);
        setTimeout(() => {
          setFormData({ nome: '', whatsapp: '', oficina: '', cidade: '' });
          setFormSubmitted(false);
        }, 5000);
      } else {
        alert('Ocorreu um erro ao enviar os dados. Por favor, tente novamente.');
      }
    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      alert('Ocorreu um erro ao enviar os dados. Por favor, tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  const openVideoModal = () => {
    setVideoModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeVideoModal = () => {
    setVideoModalOpen(false);
    document.body.style.overflow = '';
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && videoModalOpen) {
        closeVideoModal();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [videoModalOpen]);

  const tabImages: Record<string, string> = {
    'kit-completo': kitCompleto,
    'treinamento': treinamento,
    'suporte': garantia
  };

  return (
    <div className="home-landing">
      {/* HEADER */}
      <header className="header" id="header">
        <div className="header-container">
          <div className="logo-container">
            <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>
              <img src={logoRuidcar} alt="RUIDCAR Logo" className="logo" />
            </a>
          </div>

          <nav className={`nav-menu ${menuOpen ? 'active' : ''}`} id="navMenu">
            <ul className="nav-list">
              <li><a href="#sobre" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('sobre'); }}>Sobre</a></li>
              <li><a href="#solucoes" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('solucoes'); }}>Soluções</a></li>
              <li><a href="#diferenciais" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('diferenciais'); }}>Diferenciais</a></li>
              <li><a href="#contato" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('contato'); }}>Contato</a></li>
            </ul>
          </nav>

          <a href="#contato" className="btn btn-header" onClick={(e) => { e.preventDefault(); scrollToSection('contato'); }}>FALE CONOSCO</a>

          <button 
            className={`menu-toggle ${menuOpen ? 'active' : ''}`} 
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            data-testid="menu-toggle"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* VERSÍCULO BAR */}
      <div className="versiculo-bar">
        <p>"Clama a mim, e responder-te-ei e anunciar-te-ei coisas grandes e firmes, que não sabes." <strong>— Jeremias 33:3</strong></p>
      </div>

      {/* HERO SECTION */}
      <section className="hero" id="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Diagnóstico de Barulho Automotivo <br />
              <span className="highlight">Mais Rápido e Mais Preciso</span>
            </h1>
            <p className="hero-subtitle">
              Tecnologia patenteada que identifica ruídos em
              <strong> segundos</strong>, elimina o achismo e transforma
              diagnóstico em lucro para sua oficina.
            </p>
            <div className="hero-cta">
              <a 
                href="#contato" 
                className="btn btn-primary btn-large"
                onClick={(e) => { e.preventDefault(); scrollToSection('contato'); }}
                data-testid="btn-quero-saber-mais"
              >
                <span>QUERO SABER MAIS</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <button className="btn-video-play" onClick={openVideoModal} data-testid="btn-video-play">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  <path d="M10 8L16 12L10 16V8Z" fill="currentColor"/>
                </svg>
                <span>ASSISTIR VÍDEO</span>
              </button>
            </div>
          </div>
          <div className="hero-image">
            <img src={ruidcarComCarro} alt="RUIDCAR - Equipamento Completo" loading="eager" />
            <div className="badge-patent">
              <span>TECNOLOGIA PATENTEADA</span>
            </div>
          </div>
        </div>

        {/* Video Modal */}
        {videoModalOpen && (
          <div className="video-modal active">
            <div className="video-modal-overlay" onClick={closeVideoModal}></div>
            <div className="video-modal-content">
              <button className="video-modal-close" onClick={closeVideoModal}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </button>
              <div className="video-modal-player">
                <iframe
                  src="https://www.youtube.com/embed/NZKot1QLwDM?autoplay=1&controls=1"
                  title="RUIDCAR Demonstração"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* MARQUEE */}
      <div className="marquee-section">
        <div className="marquee">
          <div className="marquee-content">
            <span>DIAGNÓSTICO MAIS RÁPIDO</span><span className="separator">✦</span>
            <span>MAIS PRECISO</span><span className="separator">✦</span>
            <span>MAIS ASSERTIVO</span><span className="separator">✦</span>
            <span>DIAGNÓSTICO MAIS RÁPIDO</span><span className="separator">✦</span>
            <span>MAIS PRECISO</span><span className="separator">✦</span>
            <span>MAIS ASSERTIVO</span><span className="separator">✦</span>
            <span>DIAGNÓSTICO MAIS RÁPIDO</span><span className="separator">✦</span>
            <span>MAIS PRECISO</span><span className="separator">✦</span>
            <span>MAIS ASSERTIVO</span><span className="separator">✦</span>
            <span>DIAGNÓSTICO MAIS RÁPIDO</span><span className="separator">✦</span>
            <span>MAIS PRECISO</span><span className="separator">✦</span>
            <span>MAIS ASSERTIVO</span><span className="separator">✦</span>
          </div>
        </div>
      </div>

      {/* SOBRE */}
      <section className="sobre" id="sobre">
        <div className="container">
          <div className="sobre-content">
            <div className="sobre-header">
              <span className="section-tag">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Sobre nós
              </span>
            </div>
            <div className="sobre-text">
              <p>
                <strong>A RUIDCAR</strong> é pioneira em tecnologia de diagnóstico automotivo
                no Brasil. Com patente registrada, desenvolvemos o único equipamento capaz de
                identificar ruídos mecânicos com precisão cirúrgica.
              </p>
              <p>
                Nossa missão é <strong>eliminar o achismo das oficinas mecânicas</strong>,
                proporcionando diagnósticos mais rápidos, mais precisos e mais assertivos.
                Isso significa mais lucro, menos retrabalho e clientes mais satisfeitos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MÉTRICAS */}
      <section className="metricas">
        <div className="container">
          <div className="metricas-grid">
            <div className="metrica-card">
              <div className="metrica-icon">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                  <path d="M40 10V40L60 50" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="40" cy="40" r="30" stroke="currentColor" strokeWidth="4"/>
                </svg>
              </div>
              <h3 className="metrica-number">90%</h3>
              <p className="metrica-text">Mais rápido que<br/>métodos tradicionais</p>
            </div>

            <div className="metrica-card">
              <div className="metrica-icon">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                  <path d="M40 10L45 30L65 35L50 50L55 70L40 60L25 70L30 50L15 35L35 30L40 10Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="metrica-number">95%</h3>
              <p className="metrica-text">Precisão no<br/>diagnóstico</p>
            </div>

            <div className="metrica-card">
              <div className="metrica-icon">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                  <path d="M30 50L35 55L50 40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                  <rect x="15" y="15" width="50" height="50" rx="5" stroke="currentColor" strokeWidth="4"/>
                </svg>
              </div>
              <h3 className="metrica-number">+300</h3>
              <p className="metrica-text">Oficinas atendidas<br/>no Brasil e no mundo</p>
            </div>

            <div className="metrica-card">
              <div className="metrica-icon">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                  <path d="M40 20V40H60" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="40" cy="40" r="25" stroke="currentColor" strokeWidth="4"/>
                </svg>
              </div>
              <h3 className="metrica-number">+70%</h3>
              <p className="metrica-text">Aumento na<br/>lucratividade</p>
            </div>
          </div>

          <div className="metricas-footer">
            <p className="metricas-statement">
              A TECNOLOGIA QUE TRANSFORMA DIAGNÓSTICO EM LUCRO
            </p>
          </div>
        </div>
      </section>

      {/* SOLUÇÕES */}
      <section className="solucoes" id="solucoes">
        <div className="container">
          <div className="solucoes-header">
            <span className="section-tag">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Soluções
            </span>
            <h2 className="section-title">CONHEÇA NOSSO ECOSSISTEMA</h2>
          </div>

          <div className="tabs-container">
            <div className="tabs-nav">
              <button
                className={`tab-btn ${activeTab === 'kit-completo' ? 'active' : ''}`}
                onClick={() => setActiveTab('kit-completo')}
                data-testid="tab-kit-completo"
              >
                <span className="tab-highlight">KIT</span> COMPLETO
              </button>
              <button
                className={`tab-btn ${activeTab === 'treinamento' ? 'active' : ''}`}
                onClick={() => setActiveTab('treinamento')}
                data-testid="tab-treinamento"
              >
                <span className="tab-highlight">TREINAMENTO</span> PRESENCIAL
              </button>
              <button
                className={`tab-btn ${activeTab === 'suporte' ? 'active' : ''}`}
                onClick={() => setActiveTab('suporte')}
                data-testid="tab-suporte"
              >
                <span className="tab-highlight">GARANTIA</span> E QUALIDADE
              </button>
            </div>

            <div className="tabs-content">
              {activeTab === 'kit-completo' && (
                <div className="tab-panel active" id="kit-completo">
                  <div className="tab-panel-content">
                    <div className="tab-text">
                      <h3>KIT COMPLETO RUIDCAR</h3>
                      <p style={{color: 'var(--white)'}}>
                        O RUIDCAR é uma <strong>máquina patenteada que simula
                        as condições reais de rodagem</strong>, permitindo que o
                        mecânico reproduza e identifique barulhos no veículo
                        sem precisar sair da oficina.
                      </p>
                      <p style={{color: 'var(--white)'}}>
                        Ideal para oficinas que buscam <strong>eliminar o achismo</strong>
                        e oferecer diagnósticos rápidos, precisos e assertivos aos clientes.
                      </p>
                      <a href="#contato" className="btn btn-primary" onClick={(e) => { e.preventDefault(); scrollToSection('contato'); }}>
                        <span>QUERO SABER MAIS</span>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </a>
                    </div>
                    <div className="tab-image">
                      <img src={tabImages['kit-completo']} alt="Kit Completo RUIDCAR" loading="lazy" />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'treinamento' && (
                <div className="tab-panel active" id="treinamento">
                  <div className="tab-panel-content">
                    <div className="tab-text">
                      <h3>TREINAMENTO PRESENCIAL</h3>
                      <p>
                        Oferecemos <strong>entrega técnica completa</strong> da máquina.
                        Um especialista RUIDCAR vai até sua empresa e passa o dia
                        inteiro realizando treinamento presencial para toda a equipe.
                      </p>
                      <p>
                        Sua equipe aprenderá a operar o equipamento, identificar
                        diferentes tipos de ruídos e realizar diagnósticos assertivos.
                        <strong> Consulte valores.</strong>
                      </p>
                      <a href="#contato" className="btn btn-primary" onClick={(e) => { e.preventDefault(); scrollToSection('contato'); }}>
                        <span>QUERO SABER MAIS</span>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </a>
                    </div>
                    <div className="tab-image">
                      <img src={tabImages['treinamento']} alt="Treinamento Presencial RUIDCAR" loading="lazy" />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'suporte' && (
                <div className="tab-panel active" id="suporte">
                  <div className="tab-panel-content">
                    <div className="tab-text">
                      <h3>GARANTIA E QUALIDADE</h3>
                      <p>
                        <strong>12 meses de garantia</strong> e suporte técnico especializado.
                        Estamos no mercado há <strong>10 anos</strong>, oferecendo equipamentos
                        fabricados <strong>100% com matéria prima nacional</strong>.
                      </p>
                      <p>
                        O kit completo pesa <strong>800kg</strong> e suporta veículos de
                        até <strong>3 toneladas</strong>. Equipamento robusto e durável
                        para sua oficina.
                      </p>
                      <a href="#contato" className="btn btn-primary" onClick={(e) => { e.preventDefault(); scrollToSection('contato'); }}>
                        <span>QUERO SABER MAIS</span>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </a>
                    </div>
                    <div className="tab-image">
                      <img src={tabImages['suporte']} alt="Garantia e Qualidade RUIDCAR" loading="lazy" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE PAÍSES */}
      <div className="marquee-section marquee-paises">
        <div className="marquee marquee-reverse">
          <div className="marquee-content">
            <span>🇧🇷 BRASIL</span><span className="separator">✦</span>
            <span>🇺🇸 EUA</span><span className="separator">✦</span>
            <span>🇲🇽 MÉXICO</span><span className="separator">✦</span>
            <span>🇦🇪 DUBAI</span><span className="separator">✦</span>
            <span>🇶🇦 QATAR</span><span className="separator">✦</span>
            <span>🇰🇼 KUWAIT</span><span className="separator">✦</span>
            <span>🇧🇴 BOLÍVIA</span><span className="separator">✦</span>
            <span>🇭🇳 HONDURAS</span><span className="separator">✦</span>
            <span>🇨🇷 COSTA RICA</span><span className="separator">✦</span>
            <span>🇦🇷 ARGENTINA</span><span className="separator">✦</span>
            <span>🇵🇾 PARAGUAI</span><span className="separator">✦</span>
            <span>🇧🇷 BRASIL</span><span className="separator">✦</span>
            <span>🇺🇸 EUA</span><span className="separator">✦</span>
            <span>🇲🇽 MÉXICO</span><span className="separator">✦</span>
            <span>🇦🇪 DUBAI</span><span className="separator">✦</span>
            <span>🇶🇦 QATAR</span><span className="separator">✦</span>
            <span>🇰🇼 KUWAIT</span><span className="separator">✦</span>
            <span>🇧🇴 BOLÍVIA</span><span className="separator">✦</span>
            <span>🇭🇳 HONDURAS</span><span className="separator">✦</span>
            <span>🇨🇷 COSTA RICA</span><span className="separator">✦</span>
            <span>🇦🇷 ARGENTINA</span><span className="separator">✦</span>
            <span>🇵🇾 PARAGUAI</span><span className="separator">✦</span>
          </div>
        </div>
      </div>

      {/* DIFERENCIAIS */}
      <section className="diferenciais" id="diferenciais">
        <div className="container">
          <div className="diferenciais-header">
            <h2 className="section-title">POR QUE ESCOLHER A RUIDCAR?</h2>
          </div>

          <div className="diferenciais-grid">
            <div className="diferencial-card">
              <div className="diferencial-number">01</div>
              <h3>Tecnologia Patenteada</h3>
              <p>Única no mercado brasileiro com patente registrada e comprovada</p>
            </div>

            <div className="diferencial-card">
              <div className="diferencial-number">02</div>
              <h3>Diagnóstico Mais Rápido</h3>
              <p>Identifica problemas em segundos, economizando tempo e dinheiro</p>
            </div>

            <div className="diferencial-card">
              <div className="diferencial-number">03</div>
              <h3>Precisão Cirúrgica</h3>
              <p>95% de precisão no diagnóstico, eliminando o achismo</p>
            </div>

            <div className="diferencial-card">
              <div className="diferencial-number">04</div>
              <h3>Suporte Especializado</h3>
              <p>Equipe técnica pronta para te auxiliar sempre que precisar</p>
            </div>

            <div className="diferencial-card">
              <div className="diferencial-number">05</div>
              <h3>ROI Comprovado</h3>
              <p>Oficinas relatam aumento de até 70% na lucratividade</p>
            </div>

            <div className="diferencial-card">
              <div className="diferencial-number">06</div>
              <h3>Treinamento Presencial</h3>
              <p>Especialista vai até sua empresa para capacitar toda a equipe</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section className="contato" id="contato">
        <div className="container">
          <div className="contato-content">
            <div className="contato-info">
              <h2>Fale Conosco</h2>
              <p>Preencha o formulário e nossa equipe entrará em contato para apresentar a solução ideal para sua oficina.</p>

              <div className="info-items">
                <div className="info-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M22 16.92V19.92C22 20.42 21.56 20.83 21.07 20.92C20.62 20.98 20.24 21 19.92 21C10.07 21 2 12.93 2 3.08C2 2.76 2.02 2.38 2.08 1.93C2.17 1.44 2.58 1 3.08 1H6.08C6.56 1 6.98 1.38 7.03 1.86C7.1 2.47 7.23 3.06 7.41 3.63C7.56 4.06 7.45 4.54 7.13 4.86L5.24 6.75C6.69 9.5 9.5 12.31 12.25 13.76L14.14 11.87C14.46 11.55 14.94 11.44 15.37 11.59C15.94 11.77 16.53 11.9 17.14 11.97C17.62 12.02 18 12.44 18 12.92V15.92C18 16.42 17.62 16.88 17.13 16.96" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <div>
                    <strong>WhatsApp</strong>
                    <p id="contact-phone">(49) 9 9999-2055</p>
                  </div>
                </div>

                <div className="info-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <div>
                    <strong>E-mail</strong>
                    <p id="contact-email">comercial@ruidcar.com.br</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contato-form">
              {!formSubmitted ? (
                <form className="contact-form" id="contactForm" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="nome">Nome Completo *</label>
                    <input 
                      type="text" 
                      id="nome" 
                      name="nome" 
                      value={formData.nome}
                      onChange={handleInputChange}
                      required 
                      data-testid="input-nome"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="whatsapp">WhatsApp *</label>
                    <input 
                      type="tel" 
                      id="whatsapp" 
                      name="whatsapp" 
                      placeholder="(00) 00000-0000" 
                      value={formData.whatsapp}
                      onChange={handleInputChange}
                      required 
                      data-testid="input-whatsapp"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="oficina">Nome da Oficina *</label>
                    <input 
                      type="text" 
                      id="oficina" 
                      name="oficina" 
                      value={formData.oficina}
                      onChange={handleInputChange}
                      required 
                      data-testid="input-oficina"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="cidade">Cidade/Estado *</label>
                    <input 
                      type="text" 
                      id="cidade" 
                      name="cidade" 
                      placeholder="Ex: São Paulo/SP" 
                      value={formData.cidade}
                      onChange={handleInputChange}
                      required 
                      data-testid="input-cidade"
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-submit" data-testid="btn-submit">
                    <span>ENVIAR MENSAGEM</span>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </form>
              ) : (
                <div className="form-success show" id="formSuccess">
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                    <circle cx="32" cy="32" r="30" stroke="#FF6B00" strokeWidth="4"/>
                    <path d="M20 32L28 40L44 24" stroke="#FF6B00" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <h3>Mensagem Enviada!</h3>
                  <p>Em breve nossa equipe entrará em contato com você.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <img src={logoRuidcar} alt="RUIDCAR Logo" />
              <p>Tecnologia patenteada para diagnóstico automotivo mais rápido e mais preciso.</p>
            </div>

            <div className="footer-links">
              <h4>Links Rápidos</h4>
              <ul>
                <li><a href="#sobre" onClick={(e) => { e.preventDefault(); scrollToSection('sobre'); }}>Sobre</a></li>
                <li><a href="#solucoes" onClick={(e) => { e.preventDefault(); scrollToSection('solucoes'); }}>Soluções</a></li>
                <li><a href="#diferenciais" onClick={(e) => { e.preventDefault(); scrollToSection('diferenciais'); }}>Diferenciais</a></li>
                <li><a href="#contato" onClick={(e) => { e.preventDefault(); scrollToSection('contato'); }}>Contato</a></li>
              </ul>
            </div>

            <div className="footer-contact">
              <h4>Contato</h4>
              <p>WhatsApp: <span id="footer-phone">(49) 9 9999-2055</span></p>
              <p>E-mail: <span id="footer-email">comercial@ruidcar.com.br</span></p>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2025 RUIDCAR. Todos os direitos reservados. | Tecnologia Patenteada</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <a 
        href="https://wa.me/5549999992055" 
        className="whatsapp-float" 
        id="whatsapp-float" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        data-testid="whatsapp-float"
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M16 0C7.164 0 0 7.164 0 16C0 18.776 0.712 21.396 1.968 23.676L0 32L8.448 30.072C10.62 31.176 13.08 31.776 15.68 31.776H16C24.836 31.776 32 24.612 32 15.776C32 11.584 30.292 7.66 27.34 4.708C24.388 1.756 20.464 0 16 0ZM16 29.072C13.744 29.072 11.544 28.488 9.604 27.376L9.136 27.104L3.96 28.408L5.28 23.344L4.96 22.86C3.732 20.844 3.072 18.516 3.072 16.112C3.072 8.908 8.908 3.072 16.112 3.072C19.576 3.072 22.844 4.42 25.3 6.876C27.756 9.332 29.104 12.6 29.104 16.064C29.072 23.268 23.204 29.072 16 29.072ZM23.172 19.304C22.82 19.128 20.86 18.164 20.54 18.044C20.22 17.924 19.988 17.864 19.756 18.216C19.524 18.568 18.756 19.472 18.552 19.704C18.348 19.936 18.144 19.968 17.792 19.792C17.44 19.616 16.152 19.212 14.624 17.852C13.428 16.788 12.616 15.48 12.412 15.128C12.208 14.776 12.388 14.584 12.564 14.408C12.724 14.248 12.916 13.992 13.092 13.788C13.268 13.584 13.328 13.436 13.448 13.204C13.568 12.972 13.508 12.768 13.42 12.592C13.332 12.416 12.616 10.456 12.328 9.752C12.048 9.068 11.76 9.164 11.548 9.164C11.344 9.156 11.112 9.156 10.88 9.156C10.648 9.156 10.268 9.244 9.948 9.596C9.628 9.948 8.604 10.912 8.604 12.872C8.604 14.832 9.98 16.732 10.156 16.964C10.332 17.196 12.616 20.78 16.192 22.5C17.152 22.92 17.904 23.172 18.488 23.356C19.452 23.668 20.332 23.62 21.028 23.532C21.804 23.432 23.392 22.588 23.68 21.656C23.968 20.724 23.968 19.932 23.88 19.792C23.792 19.652 23.524 19.48 23.172 19.304Z" fill="white"/>
        </svg>
      </a>
    </div>
  );
}
