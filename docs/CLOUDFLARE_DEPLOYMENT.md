# Hospedagem da LAYLA no Cloudflare

## Projeto criado

- Plataforma: Cloudflare Pages
- Nome do projeto: `layla`
- Endereço de projeto: https://layla-17u.pages.dev
- Repositório: `juliomaster087-hub/layla`
- Branch de produção: `main`
- Build output: `dist`

## Build configurado

O projeto é estático, sem framework ou etapa de compilação. O comando de build copia apenas os arquivos necessários ao site:

```sh
mkdir -p dist && cp index.html styles.css app.js dist/ && cp -r src dist/
```

Isso evita publicar no diretório do site a documentação interna, os testes e os arquivos de configuração do repositório.

## Publicação automática

O projeto está conectado ao GitHub para acompanhar a branch `main`. Um commit novo deve iniciar o processo de build e deploy. Antes de divulgar o endereço, verificar no painel do Cloudflare se a etapa de build e a etapa de deploy terminaram com sucesso e abrir a página publicada em celular e computador.

## Custos e segurança

- Não foi configurado domínio personalizado.
- Não foram adicionados Workers pagos, banco de dados ou serviços de IA.
- Não foi habilitado faturamento nem adicionado cartão durante esta configuração.
- A hospedagem gratuita está sujeita aos limites e termos vigentes da Cloudflare.
- Não adicionar chaves privadas ou dados de estudantes ao frontend.
