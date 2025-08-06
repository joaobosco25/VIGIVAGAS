# Guia de Instalação - Portal do Vigilante

## 🌐 Site Online

**O Portal do Vigilante já está disponível online em:**
**https://uwaxrkxx.manus.space**

Não é necessário instalar nada para usar o sistema. Basta acessar o link acima!

---

## 💻 Instalação Local (Opcional)

Se você deseja executar o site localmente para desenvolvimento ou personalização:

### Pré-requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Editor de código (VS Code recomendado)
- Servidor web local (opcional, mas recomendado)

## 📥 Instalação Simples

### Opção 1: Abertura Direta
1. Baixe todos os arquivos do projeto
2. Mantenha a estrutura de pastas intacta
3. Abra o arquivo `index.html` diretamente no navegador

### Opção 2: Servidor Local (Recomendado)

#### Usando VS Code com Live Server
1. Abra o VS Code
2. Instale a extensão "Live Server"
3. Abra a pasta do projeto no VS Code
4. Clique com botão direito em `index.html`
5. Selecione "Open with Live Server"

#### Usando Python (se disponível)
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Acesse: http://localhost:8000

#### Usando Node.js (se disponível)
```bash
# Instalar servidor simples
npm install -g http-server

# Executar na pasta do projeto
http-server
```

## 📁 Estrutura de Arquivos Necessária

```
vigilante-website/
├── index.html          ← OBRIGATÓRIO
├── css/
│   └── style.css       ← OBRIGATÓRIO
├── js/
│   └── script.js       ← OBRIGATÓRIO
├── data/
│   └── vigilantes.json ← OBRIGATÓRIO
├── images/             ← OBRIGATÓRIO
│   ├── hero-vigilante.png
│   ├── security-tech.jpg
│   └── corporate-security.jpg
├── README.md           ← Documentação
└── INSTALACAO.md       ← Este arquivo
```

## ✅ Verificação da Instalação

1. Abra o site no navegador
2. Verifique se:
   - ✅ O header aparece corretamente
   - ✅ As imagens carregam
   - ✅ O formulário está visível e funcional
   - ✅ A seção de login administrativo aparece
   - ✅ Os estilos estão aplicados
   - ✅ Não há erros no console (F12)

## 🔧 Testando as Funcionalidades

### 1. Teste do Formulário de Cadastro
1. Navegue até a seção "Cadastro"
2. Preencha os campos da Etapa 1
3. Teste as máscaras automáticas (telefone e CPF)
4. Avance para a Etapa 2
5. Teste o upload de arquivo PDF
6. Complete o cadastro

### 2. Teste do Login Administrativo
1. Navegue até a seção "Dados"
2. Use as credenciais de demonstração:
   - **E-mail**: admin@portalvigilante.com
   - **Senha**: admin123
3. Verifique se a área administrativa aparece
4. Teste os filtros e busca
5. Teste o logout

## 🚨 Solução de Problemas

### Problema: Imagens não carregam
**Solução**: Verifique se as imagens estão na pasta `images/` e se os nomes dos arquivos estão corretos.

### Problema: Estilos não aplicados
**Solução**: Verifique se o arquivo `css/style.css` existe e se o caminho no HTML está correto.

### Problema: Formulário não funciona
**Solução**: Verifique se o arquivo `js/script.js` está carregando corretamente e se não há erros no console.

### Problema: Login não funciona
**Solução**: 
- Verifique se está usando as credenciais corretas
- Confirme se o JavaScript está habilitado
- Verifique se o LocalStorage está disponível

### Problema: Upload de arquivo não funciona
**Solução**:
- Certifique-se de que está usando um arquivo PDF
- Verifique se o arquivo tem menos de 5MB
- Use um servidor local em vez de abrir o arquivo diretamente

### Problema: CORS Error
**Solução**: Use um servidor local em vez de abrir o arquivo diretamente no navegador.

### Problema: Dados não persistem
**Solução**: 
- Os dados são salvos no LocalStorage do navegador
- Cada navegador/dispositivo tem seus próprios dados
- Não limpe o cache do navegador se quiser manter os dados

## ⚙️ Configurações Opcionais

### Personalização de Cores
Edite o arquivo `css/style.css` na seção `:root` para alterar as cores:
```css
:root {
    --primary-color: #1a365d;    /* Cor principal */
    --secondary-color: #2d5a87;  /* Cor secundária */
    --accent-color: #3182ce;     /* Cor de destaque */
    --success-color: #38a169;    /* Cor de sucesso */
    --danger-color: #e53e3e;     /* Cor de erro */
}
```

### Alterando Credenciais de Admin
No arquivo `js/script.js`, localize a seção `AdminAuth` e altere:
```javascript
this.adminCredentials = {
    email: 'seu-email@exemplo.com',
    password: 'sua-senha-segura'
};
```

### Dados de Exemplo
O sistema inclui alguns dados de exemplo. Para removê-los:
1. Abra o arquivo `js/script.js`
2. Localize a seção "Adicionar dados de exemplo" no final do arquivo
3. Comente ou remova o código

## 💾 Backup e Restauração de Dados

### Fazendo Backup
1. Acesse a área administrativa (faça login)
2. Clique em "Exportar"
3. Salve o arquivo JSON gerado

### Restaurando Dados
1. Abra o console do navegador (F12)
2. Execute o comando:
```javascript
// Substitua 'dados_backup' pelo conteúdo do seu arquivo JSON
localStorage.setItem('vigilantes_db', JSON.stringify(dados_backup));
location.reload();
```

## 🔄 Atualizações

### Para atualizar o sistema:
1. Faça backup dos dados (exportar)
2. Substitua os arquivos antigos pelos novos
3. Mantenha a estrutura de pastas
4. Teste todas as funcionalidades
5. Importe os dados salvos (se necessário)

## 🌐 Deploy em Produção

### GitHub Pages
1. Crie um repositório no GitHub
2. Faça upload dos arquivos
3. Ative o GitHub Pages nas configurações
4. Acesse via URL do GitHub Pages

### Netlify
1. Conecte seu repositório GitHub ao Netlify
2. Configure o deploy automático
3. Acesse via URL fornecida pelo Netlify

### Servidor Próprio
1. Faça upload dos arquivos para seu servidor
2. Configure o servidor web (Apache/Nginx)
3. Certifique-se de que os arquivos estão acessíveis

## 📋 Checklist de Instalação

- [ ] Arquivos baixados e estrutura preservada
- [ ] Servidor local configurado (se necessário)
- [ ] Site abre corretamente no navegador
- [ ] Formulário de cadastro funcional
- [ ] Máscaras de input funcionando
- [ ] Upload de arquivo testado
- [ ] Login administrativo testado
- [ ] Área administrativa acessível
- [ ] Busca e filtros funcionando
- [ ] Exportação de dados testada
- [ ] Responsividade verificada
- [ ] Console sem erros

## 🆘 Suporte Técnico

### Se encontrar problemas:
1. Verifique o console do navegador (F12) para erros
2. Confirme que todos os arquivos estão presentes
3. Teste em outro navegador
4. Use um servidor local se estiver abrindo diretamente
5. Verifique se o JavaScript está habilitado
6. Confirme se o LocalStorage está disponível

### Logs Úteis
Para debug, abra o console e execute:
```javascript
// Verificar dados salvos
console.log(localStorage.getItem('vigilantes_db'));

// Verificar token de admin
console.log(localStorage.getItem('admin_token'));

// Limpar todos os dados (cuidado!)
// localStorage.clear();
```

## 🎯 Funcionalidades Principais

### ✅ Implementadas e Testadas:
1. **Cadastro de Vigilantes**
   - Formulário multi-etapas
   - Validações em tempo real
   - Upload de currículo (PDF)
   - Campo empresa anterior

2. **Sistema Administrativo**
   - Login protegido
   - Visualização de dados
   - Busca e filtros
   - Exportação de dados

3. **Interface Responsiva**
   - Design adaptável
   - Compatibilidade mobile
   - Navegação intuitiva

---

**Instalação concluída com sucesso! O Portal do Vigilante está pronto para uso.**

**🌐 Lembre-se: O site já está disponível online em https://uwaxrkxx.manus.space**

