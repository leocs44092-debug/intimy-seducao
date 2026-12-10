# Intimy Sedução

Site estático, responsivo e em português para a marca Intimy Sedução. Feito com HTML, CSS e JavaScript sem dependências de build.

## Arquivos

- `index.html`: estrutura, conteúdo, metadados de SEO e seções do site.
- `style.css`: identidade visual, layout responsivo e animações.
- `script.js`: busca e filtros do catálogo, menu mobile, animações e links do WhatsApp.
- `images/`: imagens SVG ilustrativas para substituir pelas fotos oficiais.

## Antes de publicar

1. Abra `script.js` e substitua `WHATSAPP_NUMBER` pelo telefone com código do país e DDD, usando apenas números (por exemplo, `5511999999999`). O mesmo número alimenta os botões do topo, FAQ, rodapé, botão flutuante e contato por produto.
2. No array `products`, substitua os exemplos pelos dados confirmados das peças: `name`, `description`, `sizes`, `category`, `image` e `imageAlt`. Categorias aceitas: `lingerie`, `biquinis`, `maios` e `saidas`. Não cadastre preços ou tamanhos sem confirmação. O texto enviado por produto seguirá o formato: “Olá! Quero a peça [NOME DA PEÇA], tamanho [TAMANHO]. Ainda está disponível?”
3. Troque as imagens SVG da pasta `images/` pelas fotos da marca, mantendo os nomes dos arquivos, ou atualize os caminhos `src` em `index.html` e `image` no array em `script.js`. Os placeholders são ilustrações da paleta da marca, não fotografias reais. Use imagens otimizadas em WebP/AVIF quando possível e preserve textos alternativos que descrevam o conteúdo real.
4. Substitua os depoimentos reservados somente por relatos reais e autorizados. Atualize também as informações de troca, entrega e pagamento quando as condições da loja estiverem definidas.
5. Se o site receber um domínio próprio, atualize as informações de compartilhamento social e inclua uma URL canônica em `index.html`.

### Fotos

| Arquivo | Uso |
| --- | --- |
| `images/logo-intimy.png` | Logo fornecida pela marca, usada no cabeçalho e rodapé |
| `images/hero-placeholder.svg` | Imagem principal do hero |
| `images/lingerie-placeholder.svg` | Coleção e produto de lingerie |
| `images/moda-praia-placeholder.svg` | Placeholder alternativo de moda praia |
| `images/maios-placeholder.svg` | Coleção e produto de maiôs |
| `images/saidas-placeholder.svg` | Coleção e produto de saídas de praia |
| `images/uso-1-placeholder.svg`, `images/uso-2-placeholder.svg`, `images/uso-3-placeholder.svg` | Seção “Um biquíni, 3 formas de usar” |
| `images/sobre-placeholder.svg` | Imagem da seção Sobre |
| `images/instagram-post-1.jpg`, `images/instagram-post-2.jpg`, `images/instagram-post-3.jpg` | Fotos reais de publicações da Intimy, exibidas na galeria com links para os posts originais |

As imagens da galeria foram obtidas de publicações públicas do perfil `@intimyseducao` e têm links para os posts originais. Confirme que você tem autorização para usá-las no site. Para manter o carregamento rápido no celular, comprima as fotos, evite arquivos muito grandes e mantenha dimensões próximas ao espaço em que serão exibidas. O catálogo usa carregamento preguiçoso (`loading="lazy"`).

## Visualizar localmente

Abra `index.html` no navegador. Para testar os links do WhatsApp, configure primeiro o número em `script.js`; antes disso, o site informa como configurá-lo em vez de abrir um link inválido.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie os arquivos deste projeto para a raiz do repositório.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Escolha a branch `main` e a pasta `/ (root)`; clique em **Save**.
5. Aguarde a publicação e abra a URL indicada na página de configurações. A cada envio para a branch selecionada, o GitHub Pages atualizará o site.

Como o projeto não usa etapa de build, não é necessário configurar Actions nem instalar dependências.

## Aviso de privacidade

O site estático não inclui formulário, analytics ou armazenamento de dados. Ao selecionar uma peça ou iniciar um contato, o navegador abre o WhatsApp com uma mensagem pré-preenchida; a conversa passa a seguir os termos e a política de privacidade do WhatsApp. Antes de coletar dados de clientes por outros meios, publique uma política de privacidade adequada e informe como esses dados serão usados.

## Checklist de testes antes do lançamento

- [ ] Celular: menu abre e fecha, filtros deslizam, conteúdo não transborda e o botão flutuante não cobre ações importantes.
- [ ] Tablet: coleções, catálogo, seção de looks e rodapé se reorganizam sem cortes.
- [ ] Computador: navegação, grade, espaçamento e foco do teclado funcionam corretamente.
- [ ] WhatsApp: número configurado com DDI + DDD; botões abrem o contato correto; mensagem de produto inclui nome e tamanho selecionados.
- [ ] Catálogo: busca por nome e filtros funcionam em conjunto; dados e imagens são reais antes da publicação.
- [ ] Conteúdo: alt texts descrevem as fotos substituídas; tamanhos, política de troca, entrega, pagamento e depoimentos estão corretos e autorizados.
- [ ] Velocidade: teste no Lighthouse em mobile; comprima imagens, confira carregamento e mantenha apenas recursos necessários.
- [ ] GitHub Pages: confirme a URL publicada e teste todos os links no site hospedado.
