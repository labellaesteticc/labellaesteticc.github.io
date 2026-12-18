# La Bella Estética Avançada & Pós-Operatório

Site estático do cliente #001. O conteúdo fica em `src/data`. Os componentes leem esses arquivos e podem ser reaproveitados em outros negócios locais trocando dados, cores e imagens.

Não há backend, banco, login, agenda própria nem CMS. O agendamento continua no MinhaAgenda.

## Desenvolvimento

Requisito: Node.js 22.23 ou mais recente.

```bash
npm install
npm run dev
```

Abra http://localhost:4321

## Build

```bash
npm run build
npm run preview
```

O HTML estático sai em `dist/`.

Verificações:

```bash
npm run lint
npm run test
```

`lint` executa `astro check`.

## Conteúdo do cliente

| O que mudar | Onde |
| --- | --- |
| Telefone, Instagram, localização, textos institucionais, SEO, MinhaAgenda | `src/data/business.ts` |
| Serviços, duração, preços e categorias | `src/data/services.ts` |
| Perguntas frequentes | `src/data/faq.ts` |
| Rótulos de botões e menu | `src/data/ui.ts` |
| Cores e tipografia | `src/styles/global.css` (variáveis no topo) |
| Fotos provisórias do layout | `public/images/stock/` e `src/data/stock.ts` |
| Fotos reais futuras da galeria | `public/images/gallery/` e `src/data/gallery.ts` |
| URL pública do site | `src/data/business.ts` (`siteUrl`) e `astro.config.mjs` (`site`), com o mesmo valor |

Para incluir um serviço, acrescente um objeto em `services` com `id`, `name`, `duration`, `priceCents` (centavos) e `categoryId`. Use `priceCents: null` quando o valor não puder aparecer. A frase do WhatsApp é gerada por `buildServiceWhatsAppUrl` em `src/lib/whatsapp.ts`.

A marca da La Bella está em `public/images/logo-la-bella-transparente.webp` (header e rodapé) e `public/favicon-la-bella.webp` (ícone). Para trocar a arte, substitua esses arquivos e o caminho em `business.hero.image`.

### IMAGENS PROVISÓRIAS

Substituir pelas imagens oficiais da La Bella antes da versão final definitiva.

O layout usa fotos genéricas em `public/images/stock/`, descritas em `src/data/stock.ts`. Elas não são a Vanessa, clientes reais nem a clínica. Para trocar pelo material oficial, substitua os arquivos e mantenha os mesmos campos (`hero`, `clinic`, `facial`, `body`, `wellness`), ou aponte os `src` de `/images/stock/` para `/images/client/`. Os componentes não precisam mudar.

Enquanto `hero.portrait` for `null`, a foto grande do hero vem de `stock.hero`. Quando houver foto real da profissional ou do espaço, preencha `hero.portrait` com `src`, `alt`, `width` e `height`. A seção Sobre usa `profile.portrait` do mesmo jeito; enquanto for `null`, mostra `stock.wellness`.

Fotos reais extras continuam em `public/images/gallery/`. A seção só aparece quando `src/data/gallery.ts` tiver itens com `alt` e caminho em `/images/gallery/`.

Depoimentos ficam em `src/data/testimonials.ts`. A seção só aparece com frases reais e autorizadas. Não inventar nota, nome ou quantidade de clientes.

Endereço e mapa: depois da confirmação, preencha `location.streetAddress` e, se houver, `location.mapEmbedUrl` com uma URL `https`. Horário oficial entra em `hours.specification`. Formação, registro e experiência entram nos campos de `profile`, que hoje estão vazios de propósito.

O site é publicado na raiz de `https://labellaesteticc.github.io`. Não use um `base` de subpasta.

## Analytics

Copie `.env.example` para `.env`.

- `PUBLIC_GA_MEASUREMENT_ID`: ID do GA4, no formato `G-XXXXXXXXXX`.
- `PUBLIC_GOOGLE_ADS_CONVERSION_ID` e `PUBLIC_GOOGLE_ADS_CONVERSION_LABEL`: os dois juntos. Sem eles, nenhuma conversão de anúncio é disparada.

Eventos prontos: `click_whatsapp`, `click_whatsapp_service` (com o nome do serviço), `click_booking` e `click_instagram`. Agendamento e WhatsApp também disparam conversão do Google Ads quando os dois campos de Ads existem.

Se as variáveis estiverem vazias ou inválidas, o site não carrega script de terceiros e não quebra. É preciso gerar o build de novo depois de alterar o `.env`. No GitHub Actions, use repository variables com os mesmos nomes.

Quando o Analytics for ligado, avalie o aviso de cookies e a LGPD antes de publicar a tag.

## Deploy

O workflow está em `.github/workflows/pages.yml`. Ele publica no GitHub Pages a cada push na branch `main`.

1. O repositório da organização precisa se chamar `labellaesteticc.github.io`.
2. Em Settings → Pages, a fonte deve ser GitHub Actions.
3. Não é necessário criar o remoto nem fazer push nesta etapa.

## Pendências La Bella

```text
[ ] restante da lista de serviços
[ ] endereço completo confirmado pela Vanessa
[ ] expediente oficial
[ ] arquivo original da logo
[ ] formação/registro profissional
[ ] fotos definitivas
[ ] confirmar se todos os preços permanecerão públicos
[ ] Google Analytics ID
[ ] Google Ads conversion tracking
```
