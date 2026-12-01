# GameTrack — sua biblioteca de jogos

O GameTrack é um protótipo de plataforma para organizar uma coleção de jogos, planejar os próximos títulos e acompanhar o progresso de cada jornada.

## Atualização — capas corrigidas

- Adiciona endereços diretos de imagem para **007 First Light**, **CONTROL Resonant** e **PRAGMATA**.
- Para **PRAGMATA**, utiliza a capa vertical publicada no Wikimedia Commons, com atribuição a Capcom France e licença Creative Commons Atribuição 4.0 (CC BY 4.0).
- Resolve as imagens pelo identificador da Steam e também pelo nome do jogo, evitando problemas de diferença entre maiúsculas e minúsculas.
- Corrige o tratamento de imagens cujo erro ocorre antes da instalação do evento de falha.
- Mantém a tentativa de fontes alternativas e o cartão com iniciais como último recurso.
- Preserva a tela inicial cinematográfica, a transição do botão **Entrar** e as demais funcionalidades da versão 6.

As imagens de **007 First Light** e **CONTROL Resonant** usam artes publicadas nos servidores da loja Steam para os aplicativos 3768760 e 3669870. A capa de **PRAGMATA** vem de [Pragmata cover.jpg, no Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pragmata_cover.jpg), extraída de um vídeo do canal oficial Capcom France e disponibilizada sob CC BY 4.0. As imagens são carregadas pela internet; por isso, precisam de conexão ativa.

## Funcionalidades

- **Início:** resumo da coleção, progresso, atalhos e jogos em andamento.
- **Biblioteca:** pesquisa, filtros, visualização em grade ou lista e ficha individual de cada jogo.
- **Quero jogar:** organização dos jogos ainda não iniciados, com prioridade e filtros.
- **Estatísticas:** jogos concluídos, tempo registrado, gêneros e destaques pessoais.
- **Histórico:** registro de sessões com data, duração, tipo e observações.
- **Escolha de jogo:** sugestões com base no tempo disponível, gênero e plataforma.
- **Metas pessoais:** acompanhamento de objetivos anuais e semanais.
- **Backup:** exportação e importação dos registros em JSON.

## Como executar

1. Abra `GameTrack-v6-corrigido.html` no Chrome, Edge ou outro navegador moderno.
2. Na tela inicial, clique em **Entrar**.
3. Use o menu lateral para navegar pela plataforma.

Não é necessário instalar dependências ou iniciar um servidor. Algumas capas são carregadas de fontes externas e precisam de internet.

## Armazenamento e privacidade

Os dados são guardados no armazenamento local do navegador, neste dispositivo. Não há conta, servidor ou sincronização entre dispositivos nesta versão. Recomenda-se exportar um backup JSON periodicamente.

A versão mantém a chave `projetoGamerData` para aproveitar os dados já salvos nas versões anteriores. A preferência de paleta continua salva separadamente.

## Tecnologias

- HTML5
- CSS3 e animações CSS
- JavaScript sem framework
- `localStorage` e `FileReader` para persistência e backup
- Imagens externas da Steam e Wikipédia para capas

## Observação sobre a entrega da DIO

Este pacote contém um protótipo web navegável, com visualização em grade e lista e interações funcionais. Caso a avaliação exija literalmente um link de protótipo do Figma, as telas ainda precisarão ser reproduzidas e conectadas nessa ferramenta.
