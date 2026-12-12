# Política do banco de questões

## Objetivo

Oferecer questões variadas para simulados, com origem rastreável e respeito aos direitos autorais.

## Regra de publicação

Uma prova estar disponível publicamente na internet não significa que suas questões podem ser copiadas, armazenadas e redistribuídas. Antes de inserir conteúdo de terceiros, verificar licença, autorização e condições de reutilização.

## Conteúdo permitido no início
- Questões escritas pela equipe/projeto.
- Questões de domínio público, após confirmação.
- Questões de terceiros com licença ou autorização expressa compatível com armazenamento e redistribuição.

Quando não houver autorização, podemos direcionar o estudante à fonte oficial em vez de republicar o conteúdo.

## Metadados mínimos por questão
- `id`: identificador estável e único.
- `exam`: ENEM, ETEC ou IF.
- `year`: ano, quando aplicável.
- `subject`: disciplina.
- `topic`: assunto.
- `statement`: enunciado.
- `options`: alternativas.
- `correctOptionId`: resposta correta.
- `explanation`: explicação original.
- `sourceName` e `sourceUrl`: origem.
- `license` e `permissionEvidence`: licença ou referência da autorização.

## Não repetição

- Cada questão deve ter ID estável.
- Cada tentativa concluída registra os IDs apresentados.
- A seleção exclui IDs já utilizados pelo estudante, dentro do escopo de não repetição definido.
- A seleção deve ser determinística e testável.
- Se não houver questões inéditas suficientes, o sistema informa isso e oferece uma prova menor ou conteúdo novo; nunca repete silenciosamente.

A IA pode explicar questões e recomendar revisões, mas não é a autoridade para verificar licenças nem para manter o histórico de repetição.
