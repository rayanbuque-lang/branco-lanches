# Branco Lanches — Landing Page

Landing page estática (HTML + CSS + JS puro), pronta pra abrir no VS Code e rodar direto no navegador (ou com Live Server).

## Estrutura

```
branco-lanches/
├── index.html        → página completa
├── css/style.css     → design system + estilos
├── js/main.js        → header, menu mobile, filtro do cardápio, animações
├── img/              → PLACEHOLDERS — troque pelas fotos reais
└── README.md
```

## Trocando as fotos (importante!)

As imagens em `img/` são placeholders com o nome escrito nelas. **Basta substituir cada arquivo pela foto real com o MESMO nome** — nenhuma linha de código precisa mudar.

| Arquivo | Foto sugerida | Proporção ideal |
|---|---|---|
| `hero.jpg` | O melhor lanche da casa, close na chapa/queijo derretendo | 4:3 vertical-ish (1400×1050) |
| `sobre-1.jpg` | Equipe trabalhando / fachada | Retrato (900×1100) |
| `sobre-2.jpg` | Ambiente interno aconchegante | Paisagem (900×760) |
| `menu-brutus.jpg` | O Brutus | 4:3 (800×600) |
| `menu-batata.jpg` | Batata recheada | 4:3 |
| `menu-filezin.jpg` | Filezin no pão francês | 4:3 |
| `menu-dog.jpg` | Cachorro-quente | 4:3 |
| `menu-porcao.jpg` | Porção/petisco | 4:3 |
| `menu-bebidas.jpg` | Bebidas/sucos | 4:3 |
| `galeria-1..6.jpg` | Mix: comida, ambiente, clientes, preparo | Quadrada (800×800) |

Dica: exporte as fotos em JPG com ~80% de qualidade pra página carregar rápido.

## Itens pendentes de confirmação com o cliente

- [ ] Horário oficial de funcionamento (há um aviso `* confirmar` na seção Localização)
- [ ] Preços dos itens (hoje está "Consulte" — trocar por valores reais quando tiver)
- [ ] Ingredientes/descrição exata do Brutus
- [ ] Depoimentos reais com autorização de nome (os atuais são representativos, sem nome)
- [ ] Instagram (se existir, adicionar no footer junto ao Facebook)
- [ ] Ano de fundação exato (o selo diz "20+ anos")

## Contatos usados no código

- WhatsApp: `5514996462666` (links `wa.me` com mensagem pré-preenchida)
- Telefone fixo: (14) 3496-3666
- Endereço: Rua Ubirajaras, 170 — Centro, Tupã-SP

Se algum número mudar, busque por `5514996462666` no `index.html` e substitua.
