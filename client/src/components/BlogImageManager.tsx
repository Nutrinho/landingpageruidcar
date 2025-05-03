import React from 'react';

// Importações das imagens para o blog
import ruidcarRed from '../assets/ruidcar-red.jpg';
import ruidcarOrange from '../assets/ruidcar-orange.jpg';
import ruidcarWhite from '../assets/ruidcar-white.jpg';
import ruidcarGray from '../assets/ruidcar-gray.jpg';
import ruidcarPink from '../assets/ruidcar-pink.jpg';
import ruidcarDual from '../assets/ruidcar-dual.jpg';
import ruidcarOsciladoras from '../assets/ruidcar-osciladoras.jpg';
import ruidcarSuportes from '../assets/ruidcar-suportes.jpg';
import ruidcarPainelControle from '../assets/ruidcar-painel-controle.jpg';
import ruidcarPainel from '../assets/ruidcar-painel.jpg';

// Mapeamento de caminhos para as imagens reais importadas
const imageMapping: Record<string, string> = {
  'src/assets/ruidcar-red.jpg': ruidcarRed,
  'src/assets/ruidcar-orange.jpg': ruidcarOrange,
  'src/assets/ruidcar-white.jpg': ruidcarWhite,
  'src/assets/ruidcar-gray.jpg': ruidcarGray,
  'src/assets/ruidcar-pink.jpg': ruidcarPink,
  'src/assets/ruidcar-dual.jpg': ruidcarDual,
  'src/assets/ruidcar-osciladoras.jpg': ruidcarOsciladoras,
  'src/assets/ruidcar-suportes.jpg': ruidcarSuportes,
  'src/assets/ruidcar-painel-controle.jpg': ruidcarPainelControle,
  'src/assets/ruidcar-painel.jpg': ruidcarPainel,
  '/assets/ruidcar-red.jpg': ruidcarRed,
  '/assets/ruidcar-orange.jpg': ruidcarOrange,
  '/assets/ruidcar-white.jpg': ruidcarWhite,
  '/assets/ruidcar-gray.jpg': ruidcarGray,
  '/assets/ruidcar-pink.jpg': ruidcarPink,
  '/assets/ruidcar-dual.jpg': ruidcarDual,
  '/assets/ruidcar-osciladoras.jpg': ruidcarOsciladoras,
  '/assets/ruidcar-suportes.jpg': ruidcarSuportes,
  '/assets/ruidcar-painel-controle.jpg': ruidcarPainelControle,
  '/assets/ruidcar-painel.jpg': ruidcarPainel
};

interface BlogImageProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Componente que gerencia as imagens do blog, substituindo caminhos de
 * imagens no conteúdo markdown por imagens reais importadas.
 */
export const BlogImage: React.FC<BlogImageProps> = ({ src, alt, className }) => {
  // Verifica se temos uma imagem mapeada para este caminho
  const imageSrc = imageMapping[src] || src;
  
  return (
    <img 
      src={imageSrc} 
      alt={alt} 
      className={`rounded-lg ${className || 'my-4 max-w-full h-auto'}`}
    />
  );
};

/**
 * Função para processar o conteúdo markdown e substituir 
 * tags de imagem pelos componentes BlogImage
 */
export function processBlogImageUrls(content: string): string {
  // Substitui os caminhos de imagem no conteúdo markdown
  let processedContent = content;
  
  Object.keys(imageMapping).forEach(imagePath => {
    // Substitui caminhos de imagem no formato markdown
    const markdownPattern = new RegExp(`!\\[(.+?)\\]\\(${imagePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\)`, 'g');
    processedContent = processedContent.replace(
      markdownPattern, 
      `![my-image](${imageMapping[imagePath]})`
    );
  });
  
  return processedContent;
}