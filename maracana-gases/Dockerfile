# Site Maracanã Gases — imagem própria e independente (EasyPanel, VPS Hostinger ou qualquer Docker)
#
# Domínio oficial: passe como argumento de build, sem barra no final.
#   docker build --build-arg SITE_URL=https://www.seudominio.com.br -t maracana-gases .
# No EasyPanel: aba "Build" > Build Arguments > SITE_URL=https://www.seudominio.com.br
# Sem SITE_URL, o site usa o endereço atual e fica com "noindex".

# 1) Gera o site estático
FROM node:22-alpine AS build
ARG SITE_URL=""
ARG SITE_INDEXING=""
ENV SITE_URL=$SITE_URL SITE_INDEXING=$SITE_INDEXING
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# 2) Serve os arquivos com Nginx na porta 80
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
