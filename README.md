# Voltek: site do catálogo

Site estático (HTML, CSS e JS, sem build).

## Publicar
1. Suba **o conteúdo desta pasta** na raiz do repositório.
2. Na Vercel: Import, Framework Preset **Other**, sem build command.

## Editar
Tudo fica em `js/data.js`: WhatsApp, Instagram, endereço, preços, cores e ficha de cada modelo.
`mostrarPrecos: false` esconde os preços do site inteiro.

Fotos: `img/motos/<modelo>-<cor>.webp`.

## Páginas
- `#/` início, `#/modelos`, `#/modelo/vl-099?cor=azul`, `#/comparar?m=vl-081,vl-099`, `#/garantia`
- `#/loja`: modo vendedor, só para quem tem o link
- `/bio`: links para a bio do Instagram
