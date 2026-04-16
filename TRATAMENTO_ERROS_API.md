# Tratamento de Erros de API - Guia Completo

## 📋 Resumo do que foi feito

### 1. **Criado arquivo utilitário** (`src/utils/apiErrorHandler.ts`)
- Centraliza toda a lógica de tratamento de erros
- Evita duplicação de código entre componentes
- Extraí mensagens específicas do backend (suporta `msg` ou `error`)

### 2. **Melhorado LoginScreen.tsx**
- ✅ Validação de entrada ANTES de fazer a requisição
- ✅ Tratamento específico de erros por status HTTP
- ✅ Exibição visual de erros com card destacado
- ✅ Estado de loading que desabilita inputs e botão
- ✅ Feedback do usuário durante requisição

### 3. **Melhorado RegisterScreen.tsx**
- ✅ Validições mais robustas (nome mínimo 3 caracteres, email válido, etc)
- ✅ Mesmo padrão de tratamento de erros
- ✅ Loading spinner no botão
- ✅ Inputs desabilitados durante requisição

---

## 🔴 Erros Tratados

### **400 - Bad Request**
```
Causas: 
- Email já existe (register)
- Senhas não coincidem
- Campos obrigatórios vazios
```

### **401 - Unauthorized**
```
Causa: Senha incorreta
```

### **404 - Not Found**
```
Causa: Usuário não encontrado no login
```

### **500 - Server Error**
```
Causa: Erro interno do servidor
```

### **Network Error**
```
Causa: Sem conexão com o servidor
```

---

## 📦 Como Usar o Utilitário

### Validar campos:
```typescript
import { validateLoginFields, validateRegisterFields } from '../../utils/apiErrorHandler';

// Login
const error = validateLoginFields(email, password);
if (error) {
  setError(error);
  return;
}

// Register
const error = validateRegisterFields(name, email, password, confirmPassword);
if (error) {
  setError(error);
  return;
}
```

### Tratar erro de API:
```typescript
import { handleApiError } from '../../utils/apiErrorHandler';

try {
  await api.post('/login', data);
} catch (error) {
  const apiError = handleApiError(error);
  setError(apiError.message); // Mensagem formatada
  console.error(apiError.code); // Código do erro
}
```

---

## ✅ Estrutura de Resposta Esperada do Backend

### Login (Esperado):
```json
{
  "msg": "Login bem-sucedido"
}
```

### Register (Esperado):
```json
{
  "msg": "User criado com sucesso",
  "usuario": { "nome": "João" }
}
```

### Erros (padrão):
```json
{
  "msg": "Mensagem de erro aqui"
}
// ou
{
  "error": "Mensagem de erro aqui"
}
```

---

## 🔧 Recomendações de Melhoria no Backend

### **PROBLEMA ENCONTRADO:**
O backend retorna mensagens em campos diferentes:
- Login usa: `{ msg: "" }`
- Register usa: `{ error: "" }`

### **SOLUÇÃO RECOMENDADA:**
Padronizar para **sempre usar `msg`** ou **sempre usar `error`**:

**Arquivo: `testeAPI/controllers/registerController.js`**
```javascript
// Mudar de:
return res.status(400).json({ error: 'Email já existe' });

// Para:
return res.status(400).json({ msg: 'Email já existe' });
```

Isso simplificaria o tratamento no frontend.

---

## 🎨 UI de Erro

O componente agora exibe erros em um card visual:
```
┌─────────────────────────────┐
│ ❌ Por favor, preencha email │
│    e senha                   │
└─────────────────────────────┘
```

Características:
- Fundo vermelho claro
- Borda vermelha à esquerda
- Texto em vermelho escuro
- Aparece acima dos inputs

---

## 🔄 Fluxo de Funcionamento

```
1. Usuário preenche form
   ↓
2. Clica no botão
   ↓
3. Validação local (validateLoginFields)
   ├─ Se erro → Mostra mensagem e para
   └─ Se OK → Continua
   ↓
4. Requisição à API
   ├─ Loading = true (desabilita tudo)
   └─ Mostra spinner no botão
   ↓
5. Resposta do servidor
   ├─ Sucesso → Redireciona para Home
   └─ Erro → handleApiError extrai mensagem
   ↓
6. Mostra mensagem de erro
   ↓
7. Loading = false (habilita tudo novamente)
```

---

## 🧪 Exemplo de Teste de Erro

### Testar "Email já existe":
```
1. Abra o app
2. Registre com: email@teste.com
3. Tente registrar novamente com o mesmo email
4. Verá: "Email já existe" (em vermelho)
```

### Testar "Senha incorreta":
```
1. Register com: email@teste.com, senha: 123456
2. Login com: email@teste.com, senha: 000000
3. Verá: "Senha incorreta"
```

### Testar sem conexão:
```
1. Desative internet
2. Tente fazer login
3. Verá: "Erro de conexão. Verifique sua internet"
```

---

## 📝 Próximas Melhorias Sugeridas

- [ ] Adicionar retry automático para erros de rede
- [ ] Toast notifications para sucesso/erro
- [ ] Cancelar requisição ao desmontar componente
- [ ] API interceptor global para logs
- [ ] Tratamento de timeout (requisição muito lenta)
- [ ] Mensagens em múltiplos idiomas (i18n)
