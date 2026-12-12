# Privacidade e segurança

A LAYLA pode ser utilizada por adolescentes. Privacidade e proteção precisam orientar o produto desde o primeiro protótipo.

## Princípios
- Coletar somente o necessário para oferecer o serviço.
- Não solicitar endereço residencial, documentos, telefone ou dados sensíveis para montar uma rotina de estudos.
- Não armazenar senhas do Google; autenticação deve ser delegada ao provedor.
- Nunca publicar tokens, chaves privadas, credenciais ou arquivos de configuração secretos no GitHub.
- Não incluir publicidade comportamental ou rastreadores no MVP.
- Explicar quando os dados ficam apenas no dispositivo e quando são enviados a um serviço externo.
- Oferecer meios claros para consultar e apagar dados quando houver contas.
- Definir controles adequados à LGPD e às regras aplicáveis a dados de crianças e adolescentes, com revisão responsável antes de abrir cadastro público.

## Antes de habilitar contas
- Publicar política de privacidade em linguagem simples.
- Definir finalidade, base legal, retenção e processo de exclusão.
- Restringir cada usuário aos próprios dados.
- Testar regras de segurança do banco.
- Não coletar data de nascimento completa se uma faixa etária for suficiente.
- Avaliar necessidade de participação/consentimento de responsável conforme a legislação aplicável.

## Segurança operacional
- Segredos somente em variáveis de ambiente do servidor/provedor.
- Validar dados no servidor.
- Aplicar limites de requisição e tratamento de erros.
- Não registrar conteúdo pessoal desnecessário em logs.
- Se um serviço externo ficar indisponível ou atingir cota, desativar a função afetada com mensagem clara; não trocar automaticamente para serviço pago.
