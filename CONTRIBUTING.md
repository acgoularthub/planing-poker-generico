# Contribuindo para o Planning Poker 🤝

Obrigado por considerar contribuir para o Planning Poker! Este documento fornece diretrizes e instruções para fazer contribuições significativas ao projeto.

## Código de Conduta

Este projeto e todos que participam dele devem seguir um código de conduta respeitoso e inclusivo. Trate todos com gentileza.

## Como Contribuir

### Reportando Bugs 🐛

Antes de criar um relatório de bug, verifique se o problema já não foi reportado. Quando você está criando um relatório de bug, inclua:

- **Um título claro e descritivo**
- **Uma descrição detalhada do comportamento observado**
- **Um exemplo específico para demonstrar o problema**
- **Qual era o comportamento esperado**
- **Screenshots (se relevante)**
- **Seu sistema operacional e versão do navegador**

### Sugerindo Melhorias e Novas Funcionalidades ✨

As sugestões de melhorias são sempre bem-vindas! Quando for criar um issue de sugestão, inclua:

- **Um título claro e descritivo**
- **Uma descrição detalhada da sugestão**
- **Exemplos de como a funcionalidade seria usada**
- **Por que você acha que essa melhoria seria útil**
- **Uma lista de aplicações similares que implementam essa funcionalidade**

### Pull Requests 📝

Pull requests são a melhor forma de propor mudanças no código. Nós usamos GitHub para alojar código, rastrear issues e pull requests.

#### Passos para enviar um Pull Request:

1. **Fork o repositório** e crie sua branch a partir de `main`
   ```bash
   git checkout -b feature/sua-funcionalidade
   ```

2. **Instale as dependências**
   ```bash
   cd nextjs_space
   yarn install
   ```

3. **Faça suas mudanças**
   - Mantenha o código limpo e legível
   - Siga o estilo de código existente
   - Adicione comentários onde apropriado

4. **Teste suas mudanças**
   ```bash
   yarn dev
   ```
   - Teste a funcionalidade manualmente
   - Certifique-se de que nada foi quebrado

5. **Commit suas mudanças**
   ```bash
   git add .
   git commit -m "Descrição clara do que foi mudado"
   ```
   - Use mensagens de commit descritivas
   - Comece com um verbo (Add, Fix, Update, Remove, etc)

6. **Push para sua branch**
   ```bash
   git push origin feature/sua-funcionalidade
   ```

7. **Abra um Pull Request**
   - Descreva o que foi mudado e por quê
   - Referencie qualquer issue relacionado (#123)
   - Forneça screenshots se a mudança é visual

## Diretrizes de Desenvolvimento

### Estrutura do Código

- **Componentes**: Use React functional components com hooks
- **Tipagem**: TypeScript é obrigatório
- **Estilos**: Use Tailwind CSS para estilização
- **Nomes**: Use camelCase para variáveis e funções, PascalCase para componentes

### Exemplo de componente:

```tsx
'use client';

import { motion } from 'framer-motion';

interface MyComponentProps {
  title: string;
  onClick: () => void;
}

export function MyComponent({ title, onClick }: MyComponentProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white p-4 rounded-lg"
      onClick={onClick}
    >
      {title}
    </motion.div>
  );
}
```

### Commits

- Use mensagens de commit atômicas e descritivas
- Exemplo: `Add observer mode functionality` ou `Fix timeout calculation for participants`

### API Routes

- Use `force-dynamic` quando a rota retorna dados dinâmicos
- Sempre validar entrada do usuário
- Retornar status HTTP apropriados (200, 400, 404, 500)
- Exemplo:
  ```typescript
  export const dynamic = 'force-dynamic';
  
  export async function POST(req: NextRequest) {
    try {
      const body = await req.json();
      // validar e processar
      return NextResponse.json({ success: true });
    } catch (error) {
      return NextResponse.json({ error: 'Failed' }, { status: 500 });
    }
  }
  ```

## Segurança

- **Nunca commite arquivos .env** - Use .env.example como template
- **Nunca exponha secrets ou API keys** - Use variáveis de ambiente
- **Valide todos os inputs** - Sempre sanitize dados de usuários
- **Proteja operações sensíveis** - Adicione validação e logging

## Performance

- Use `useMemo` para cálculos caros
- Use `useCallback` para callbacks estáveis
- Implemente lazy loading quando apropriado
- Otimize imagens e assets

## Testes

Antes de enviar um pull request:

```bash
cd nextjs_space

# Verificar tipos TypeScript
yarn tsc --noEmit

# Rodar a aplicação em dev
yarn dev

# Testar manualmente todas as funcionalidades afetadas
```

## Perguntas?

Sinta-se livre para abrir uma issue com a tag `question` ou entrar em contato através de uma discussion.

---

**Obrigado por contribuir para o Planning Poker! 🙏**
