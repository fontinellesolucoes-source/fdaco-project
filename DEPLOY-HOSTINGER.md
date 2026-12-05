# Guia de Deploy - FD AÇO na Hostinger

## Visão Geral

Este é um site estático (SPA - Single Page Application) construído com React + Vite. Não requer servidor Node.js, banco de dados ou qualquer backend. Basta fazer upload dos arquivos para a hospedagem.

## Pré-requisitos

- Plano de hospedagem na Hostinger (qualquer plano serve, até o mais básico)
- Acesso ao painel hPanel da Hostinger
- Domínio configurado (ex: fdaco.com.br)

## Passo a Passo

### 1. Fazer o Build (já feito)

O build já foi gerado na pasta `dist/`. Se precisar refazer:

```bash
pnpm install
pnpm build
```

A pasta `dist/` contém todos os arquivos prontos para upload.

### 2. Upload via Gerenciador de Arquivos da Hostinger

1. Acesse o **hPanel** da Hostinger
2. Vá em **Gerenciador de Arquivos**
3. Navegue até a pasta `public_html`
4. **Delete** todo o conteúdo existente em `public_html` (faça backup antes se necessário)
5. Faça upload do arquivo **fd-aco-site.zip**
6. Extraia o zip dentro de `public_html`
7. Verifique se os arquivos estão na raiz de `public_html`:
   - `public_html/index.html`
   - `public_html/.htaccess`
   - `public_html/assets/`
   - `public_html/images/`
   - `public_html/robots.txt`
   - `public_html/sitemap.xml`

### 3. Upload via FTP (alternativa)

1. No hPanel, vá em **Contas FTP** e anote as credenciais
2. Use um cliente FTP como FileZilla
3. Conecte-se ao servidor
4. Navegue até `public_html`
5. Faça upload de **todo o conteúdo** da pasta `dist/` para `public_html`

### 4. Verificações Pós-Deploy

- Acesse seu domínio e verifique se a página inicial carrega
- Teste a navegação entre páginas (Home, Quem Somos, Produtos, etc.)
- Verifique se as imagens carregam corretamente
- Teste o botão do WhatsApp
- Teste em dispositivos móveis

## Estrutura dos Arquivos

```
public_html/
├── .htaccess          ← Configuração Apache (SPA routing, cache, segurança)
├── index.html         ← Página principal
├── robots.txt         ← Configuração para buscadores
├── sitemap.xml        ← Mapa do site para SEO
├── assets/
│   ├── index-*.css    ← Estilos compilados
│   └── index-*.js     ← JavaScript compilado
└── images/
    ├── logo.png       ← Logo da empresa
    ├── favicon.png    ← Ícone do navegador
    ├── header.mp4     ← Vídeo do hero
    └── ...            ← Demais imagens do site
```

## O que o .htaccess faz

O arquivo `.htaccess` inclui:

- **SPA Routing**: Redireciona todas as URLs para `index.html` (necessário para navegação do React Router)
- **HTTPS**: Redireciona HTTP para HTTPS automaticamente
- **Compressão GZIP**: Comprime HTML, CSS, JS e JSON para carregamento mais rápido
- **Cache**: Configura cache de 1 ano para imagens, CSS e JS (com hash no nome)
- **Segurança**: Headers de segurança (X-Content-Type-Options, X-Frame-Options, etc.)

## SSL/HTTPS

A Hostinger oferece SSL gratuito. Para ativar:

1. No hPanel, vá em **SSL**
2. Ative o certificado SSL gratuito (Let's Encrypt)
3. Aguarde a propagação (pode levar até 24h)

## Domínio Personalizado

Se ainda não configurou o domínio:

1. No hPanel, vá em **Domínios**
2. Aponte o domínio para os nameservers da Hostinger
3. Aguarde a propagação DNS (24-48h)

## Atualizações Futuras

Para atualizar o site:

1. Faça as alterações no código fonte
2. Execute `pnpm build`
3. Faça upload dos novos arquivos da pasta `dist/` para `public_html`
4. Os arquivos CSS/JS têm hash no nome, então não há problema de cache

## Suporte

- Hostinger: https://www.hostinger.com.br/suporte
- Documentação Vite: https://vitejs.dev/guide/static-deploy
