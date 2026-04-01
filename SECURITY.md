# Política de Segurança 🔐

## Reportando Vulnerabilidades

Se você descobrir uma vulnerabilidade de segurança, **por favor não abra uma issue pública**. Em vez disso:

1. Envie um email para: [seu-email-aqui@example.com]
2. Inclua uma descrição detalhada da vulnerabilidade
3. Forneça passos para reproduzir o problema
4. Seja respeitoso e dê tempo para a equipe corrigir

## Práticas de Segurança

### Variáveis de Ambiente

- **Nunca** commite arquivos `.env` com valores reais
- Use `.env.example` como template
- Mantenha secrets seguros e privados

### Dados Sensíveis

- Nunca exponha senhas, tokens ou chaves de API
- Valide e sanitize todos os inputs de usuários
- Use variáveis de ambiente para configurações sensíveis

### Dependências

- Mantenha as dependências atualizadas
- Verifique regularmente por vulnerabilidades:
  ```bash
  npm audit
  yarn audit
  ```
- Respeite os avisos de segurança

### Validação

- Valide sempre os dados recebidos da API
- Use TypeScript para type-safety
- Implemente rate limiting para prevenir abuso
- Use HTTPS em produção

## Boas Práticas

1. **Não confie em dados do cliente**
   - Sempre valide no servidor
   - Nunca faça decisões de segurança baseado em dados do cliente

2. **Mantenha registros (logs)**
   - Registre operações sensibles
   - Monitore atividades suspeitas

3. **Atualize regularmente**
   - Node.js
   - Dependências npm/yarn
   - Sistema operacional

4. **Teste seguriça**
   - Teste manualmente contra ataques comuns
   - Revise código regularmente
   - Use ferramentas de verificação estática

## Responsabilidade

Ao usar este software, você concorda que:

- O software é fornecido "como está"
- Você é responsável pela segurança de sua implementação
- Você irá manter seus secrets seguros
- Vocé irá seguir as melhores práticas de segurança

---

**Obrigado por ajudar a manter este projeto seguro! 🙏**
