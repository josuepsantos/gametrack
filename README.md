# GameTrack

Biblioteca pessoal de jogos em HTML, CSS e JavaScript, sem framework ou dependências de instalação.

## Executar

Para desenvolver localmente com consultas automáticas, instale Node.js se necessário, abra esta pasta no terminal e execute `node server.js`. Depois acesse `http://127.0.0.1:3000`. Isso é apenas para rodar uma cópia local; quem usa o endereço publicado no Vercel não precisa executar esse comando. No endereço local, as funções em `api/` consultam Steam e Metacritic. Também é possível abrir `index.html` direto, mas o navegador bloqueia essas consultas iniciadas por arquivos locais. A interface fica separada entre `index.html`, `styles.css` e arquivos JavaScript externos.

## O que está incluído

- Painel inicial, biblioteca com busca e filtros, minha fila, descoberta de jogos da Steam, estatísticas, histórico e perfil gamer.
- Progresso, sessões, metas, avaliação, edição dos dados, importação e exportação de backup JSON.
- Preferências **Automático**, **Claro**, **Diurno** e **Noturno**, salvas no navegador. Automático segue `prefers-color-scheme` do dispositivo.
- Registros do The Game Awards por edição, categoria e resultado, com fonte opcional e edição na ficha do jogo.
- Capas, vídeos curtos da Steam na ficha do jogo e imagens de fallback quando não há trailer disponível.

## Dados e privacidade

A aba “Descobrir jogos” consulta vitrines públicas da Steam e remove títulos que já estão na coleção. Ao adicionar por ali, o jogo entra na fila e recebe os dados disponíveis da loja. O cadastro manual consulta a página do Metacritic filtrada para PC para preencher a nota; a loja Steam fornece os outros dados disponíveis, como descrição e trailer. A duração da campanha e prêmios sem fonte confiável ficam como “a confirmar”. Trailers disponíveis podem tocar dentro da ficha; também é possível informar um link do YouTube.

A biblioteca continua usando `localStorage` na chave `projetoGamerData`; os dados existentes são preservados e ganham campos novos quando necessário. Preferência visual: `gametrackThemeV4`. Os registros e preferências permanecem neste navegador e dispositivo; use Exportar biblioteca para criar um backup JSON. Só é preciso exportar e importar se você mudar de uma cópia aberta em `file://` para uma cópia local em `http://127.0.0.1:3000`. Ao atualizar o site publicado no mesmo endereço Vercel que já usa, os dados desse endereço continuam no navegador e essa migração não é necessária.

As fichas mostram os resultados do The Game Awards registrados e as indicações de 2026 com links para as fontes oficiais. As indicações de 2026 aparecem como “Indicado” enquanto os vencedores não forem anunciados. Também é possível acrescentar, editar ou remover reconhecimentos na ficha de cada jogo.

## Tecnologias

- HTML5
- CSS3 com tokens semânticos de tema
- JavaScript sem framework
- `localStorage`, `FileReader` e assets públicos da Steam
