# Amanda Casagrande — Site

Landing page estática para a psicóloga **Amanda Casagrande (CRP 07/40426)**, inspirada na estrutura/experiência da página de referência, com conteúdo e identidade adaptados para psicologia.

## Estrutura

- `index.html` — página única (one-page)
- `styles.css` — estilos
- `script.js` — interações (menu mobile, scroll suave, FAQ, animações suaves)
- `images/` — imagens e placeholders (SVG, leves)

## Como visualizar

Abra o arquivo `index.html` no navegador.

## Como personalizar

### Fotos (placeholders)
Substitua os arquivos em `images/` pelas fotos reais (mantenha os mesmos nomes para não precisar editar o HTML):
- `images/hero-portrait.svg` → foto principal (retrato). Recomendado: **800x1000 px** (vertical).
- `images/sobre-placeholder.svg` → foto da seção "Sobre". Recomendado: **800x1000 px**.
- `images/espaco-1.svg` → foto do consultório (horizontal). Recomendado: **1200x900 px**.
- `images/espaco-2.svg` → detalhe do consultório (vertical). Recomendado: **800x1067 px**.

> Dica: para manter o site leve, exporte as fotos em **WebP** (qualidade ~80) e atualize as extensões no `index.html` se desejar.

### Textos
- **Sobre / abordagem**: edite a seção `#sobre` no `index.html`.
- **Áreas de atuação**: edite os cards na seção `#areas`.
- **Depoimentos**: edite os cards na seção `#depoimentos` (substitua pelos relatos reais com autorização).
- **FAQ**: edite as perguntas em `#duvidas`.

### Contato
Os dados de contato (WhatsApp, e-mail, endereço, CRP) estão no `index.html`. Para trocar o número do WhatsApp, substitua o link `https://wa.me/5551988886666` pelo novo número (formato internacional, só dígitos).

## Publicação (GitHub Pages)
No repositório do GitHub: **Settings → Pages → Deploy from a branch** → selecione a branch `main` e a pasta `/ (root)`.
