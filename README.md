# Intimy Sedução

Site estático, responsivo e em português para a marca Intimy Sedução. Feito com HTML, CSS e JavaScript sem dependências de build.

## Arquivos

- `index.html`: estrutura, conteúdo, metadados de SEO e seções do site.
- `style.css`: identidade visual, layout responsivo e animações.
- `dados.js`: central de dados da loja: telefone do WhatsApp, produtos, depoimentos e FAQ.
- `script.js`: renderização do catálogo e FAQ, busca, filtros, menu mobile e links do WhatsApp.
- `images/`: logo e fotos reais vinculadas às publicações do Instagram da Intimy.

## Atualizar os dados da loja

Edite somente `dados.js` para atualizar as informações comerciais:

- `whatsappNumero`: número com DDI e DDD, somente dígitos. O número atual é `5573981942002`. Ele alimenta os links do cabeçalho, FAQ, rodapé, botão flutuante e catálogo.
- `produtos`: cada peça contém `nome`, `categoria`, `descricao`, `foto`, `alt` e `instagram`. Categorias válidas: `Lingerie`, `Biquínis`, `Maiôs` e `Saídas`. Preços e tamanhos não são cadastrados: o site informa que ambos devem ser consultados pelo WhatsApp.
- `depoimentos`: mantenha a lista vazia até ter relatos verdadeiros e autorizados. Para exibir um relato, use `texto`, `autoria` e `autorizado: true`.
- `faq`: preencha `prazoEntrega`, `trocas`, `pagamento` e `comoDescobrirTamanho` somente com informações confirmadas. Campos vazios mostram um convite para confirmar pelo WhatsApp.

Para atualizar uma foto, salve a imagem na pasta `images/` e altere `foto` e `alt` do produto correspondente em `dados.js`. As fotos de produto têm links para os posts originais no Instagram.

### Fotos

| Arquivo | Uso |
| --- | --- |
| `images/logo-intimy.png` | Logo fornecida pela marca, usada no cabeçalho e rodapé |
| `images/biquini-floral-quente.jpg`, `images/biquini-verde-amarelo.jpg`, `images/biquini-fita-marrom.jpg`, `images/biquini-fio-dental-brasil.jpg` | Biquínis |
| `images/saia-tricot-marrom.jpg`, `images/calca-ana.jpg`, `images/saida-mykonos.jpg`, `images/santorini-biquini-saida.jpg`, `images/conjunto-black-biquini-saida.jpg` | Saídas e looks de praia |
| `images/lingerie-renda-babadinhos.jpg`, `images/camisola-encanto-vermelho.jpg` | Lingerie |
| `images/biquini-floral-post-2.jpg` | Foto vinculada a outra publicação floral, na seção Instagram |

As fotos foram obtidas dos posts públicos indicados em `dados.js`; cada card inclui um link para sua publicação de origem. O catálogo carrega imagens sob demanda. Os arquivos SVG `*-placeholder.svg` ainda existentes no projeto não são usados na página.

## Visualizar localmente

Abra `index.html` no navegador. Os links do WhatsApp usam o número centralizado em `dados.js`.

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
- [ ] WhatsApp: botões abrem `5573981942002`; cada peça pergunta o preço e os tamanhos disponíveis.
- [ ] Catálogo: busca por nome e filtros funcionam em conjunto; cada card usa foto e texto de uma publicação real.
- [ ] Conteúdo: alt texts descrevem as fotos; respostas de FAQ e depoimentos só são preenchidos com dados confirmados e autorizados.
- [ ] Velocidade: teste no Lighthouse em mobile; comprima imagens, confira carregamento e mantenha apenas recursos necessários.
- [ ] GitHub Pages: confirme a URL publicada e teste todos os links no site hospedado.
