# Prévias de sites

Repositório com as prévias dos sites de clientes. **Cada site fica em sua própria pasta**
e tem **seu próprio projeto na Vercel**, com o nome do cliente.

| Pasta | Projeto na Vercel | Link público |
|---|---|---|
| `bessa-gas/` | `bessa-gas` | https://bessa-gas.vercel.app |
| `ilha-gas/` | `ilha-gas` | https://ilha-gas.vercel.app |
| `ernando-gas/` | `ernando-gas` | https://ernando-gas.vercel.app |
| `santo-antonio-gas/` | `santo-antonio-gas` | https://santo-antonio-gas.vercel.app |

## Como adicionar um novo site

1. Crie uma pasta com o nome do cliente (ex.: `nome-do-cliente/`) com o `index.html` dentro.
2. Na Vercel, crie um projeto com o mesmo nome (`nome-do-cliente`), conectado a este
   repositório, com **Root Directory** = `nome-do-cliente`.
3. Faça commit e push na branch `main`: a Vercel publica sozinha em
   `https://nome-do-cliente.vercel.app`.

Cada projeto só publica quando os arquivos da sua pasta mudam.
