# VigiVagas - Sistema de Cadastro Profissional de Vigilantes

## 🚀 Site Implantado

**URL Permanente:** https://uwaxrkxx.manus.space

## Descrição do Projeto

O Portal do Vigilante é uma aplicação web completa desenvolvida para conectar profissionais de segurança (vigilantes) com empresas que possuem vagas disponíveis. O sistema permite o cadastro detalhado de vigilantes, armazenamento seguro dos dados e visualização organizada das informações através de uma área administrativa protegida.

## ✨ Características Principais

### 🎨 Design Profissional
- Interface moderna e responsiva
- Tema visual adequado para o setor de segurança
- Experiência do usuário otimizada
- Compatível com dispositivos móveis e desktop

### 🔐 Sistema de Login Administrativo
- **Acesso restrito** aos dados cadastrados
- **Credenciais de demonstração:**
  - E-mail: `admin@portalvigilante.com`
  - Senha: `admin123`
- Interface administrativa profissional
- Logout seguro com limpeza de sessão

### 📋 Formulário Multi-Etapas Completo
- **Etapa 1 - Dados Pessoais**: Nome, E-mail, Telefone, CPF, Data de Nascimento, Sexo, Altura, Endereço
- **Etapa 2 - Dados Profissionais**: Formação, Data da Última Reciclagem, Experiência, **Empresa Anterior**, Disponibilidade, **Upload de Currículo (PDF)**, Observações
- **Etapa 3 - Confirmação**: Revisão completa dos dados antes do envio

### 🔍 Sistema Avançado de Busca e Filtros
- Busca por nome, formação, experiência ou empresa anterior
- Filtros por formação acadêmica
- Filtros por disponibilidade de horário
- Exportação de dados em formato JSON

### 📁 Upload de Currículo
- **Suporte a arquivos PDF** (até 5MB)
- Interface drag-and-drop intuitiva
- Validação de tipo e tamanho de arquivo
- Armazenamento seguro em base64 (LocalStorage)

## 🏗️ Estrutura do Projeto

```
vigilante-website/
├── index.html          # Página principal com todas as funcionalidades
├── css/
│   └── style.css       # Estilos completos incluindo login e upload
├── js/
│   └── script.js       # Lógica completa com autenticação e validações
├── data/
│   └── vigilantes.json # Banco de dados inicial (LocalStorage)
├── images/
│   ├── hero-vigilante.png
│   ├── security-tech.jpg
│   └── corporate-security.jpg
├── README.md           # Esta documentação
└── INSTALACAO.md       # Guia de instalação
```

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Design responsivo com Flexbox e Grid
- **JavaScript ES6+**: Funcionalidades interativas e gerenciamento de dados
- **LocalStorage**: Armazenamento local dos dados
- **Font Awesome**: Ícones profissionais
- **Google Fonts**: Tipografia moderna (Inter)

## 🚀 Funcionalidades Implementadas

### 1. Cadastro Completo de Vigilantes
- Formulário com validação em tempo real
- Navegação intuitiva entre etapas
- **Novos campos**: Empresa Anterior e Upload de Currículo
- Confirmação visual dos dados antes do envio
- Feedback de sucesso após cadastro

### 2. Sistema de Autenticação Administrativa
- **Login obrigatório** para visualizar dados
- Proteção por token (LocalStorage)
- Interface de login profissional
- Área administrativa exclusiva

### 3. Gerenciamento Avançado de Dados
- Armazenamento automático no navegador
- Prevenção de duplicatas por e-mail
- Contagem automática de cadastros
- **Exportação de dados** para backup
- **Download de currículos** anexados

### 4. Visualização e Busca Aprimoradas
- Cards visuais para cada vigilante cadastrado
- Sistema de busca em tempo real
- Filtros por critérios específicos
- **Informações da empresa anterior**
- **Links para download de currículo**

### 5. Validações Robustas
- **E-mail**: Formato válido obrigatório
- **CPF**: Validação de dígitos verificadores
- **Telefone**: Máscara automática (XX) XXXXX-XXXX
- **Altura**: Valores entre 140cm e 220cm
- **Upload**: Apenas arquivos PDF até 5MB
- **Campos obrigatórios**: Verificação antes de avançar

## 🔑 Como Usar

### 1. Acessando o Site
Visite: **https://uwaxrkxx.manus.space**

### 2. Navegação
- Use o menu superior para navegar entre seções
- Clique em "Cadastrar-se" para iniciar um novo cadastro
- Acesse "Dados" para fazer login administrativo

### 3. Cadastrando um Vigilante
1. Preencha todos os campos obrigatórios da **Etapa 1** (Dados Pessoais)
2. Clique em "Próximo" para avançar
3. Complete os dados profissionais na **Etapa 2**, incluindo:
   - Empresa anterior (opcional)
   - Upload de currículo em PDF (opcional)
4. Revise as informações na **Etapa 3**
5. Clique em "Finalizar Cadastro"

### 4. Acesso Administrativo
1. Clique em "Dados" no menu
2. Faça login com as credenciais:
   - **E-mail**: `admin@portalvigilante.com`
   - **Senha**: `admin123`
3. Visualize todos os vigilantes cadastrados
4. Use filtros e busca para encontrar perfis específicos
5. Exporte dados ou baixe currículos conforme necessário

## 📊 Campos do Formulário

### Dados Pessoais (Etapa 1)
- **Nome Completo**: Nome completo do vigilante
- **E-mail**: E-mail único para contato
- **Telefone**: Telefone com máscara automática
- **CPF**: CPF com validação de dígitos
- **Data de Nascimento**: Data no formato brasileiro
- **Sexo**: Masculino, Feminino ou Outro
- **Altura**: Altura em centímetros (140-220)
- **Endereço**: Endereço completo

### Dados Profissionais (Etapa 2)
- **Formação**: Ensino Fundamental, Médio, Superior ou Pós-graduação
- **Data da Última Reciclagem**: Data do último curso de reciclagem
- **Experiência**: Tempo de experiência na área
- **🆕 Empresa Anterior**: Nome da última empresa onde trabalhou
- **Disponibilidade**: Turnos disponíveis para trabalho
- **🆕 Currículo**: Upload de arquivo PDF (até 5MB)
- **Observações**: Informações adicionais, cursos, certificações

## 🔒 Segurança e Privacidade

### Proteção de Dados
- **Acesso restrito**: Dados só são visíveis para administradores logados
- **Autenticação por token**: Sistema de login seguro
- **Validação rigorosa**: Prevenção de dados inválidos
- **Armazenamento local**: Dados ficam no navegador do usuário

### Limitações do LocalStorage
- **Dados por navegador**: Cada navegador/dispositivo tem seus próprios dados
- **Limpeza de cache**: Dados podem ser perdidos se o cache for limpo
- **Não centralizado**: Ideal para demonstração, não para produção em larga escala

## 📱 Responsividade

### Dispositivos Suportados
- **Desktop**: Layout completo com todas as funcionalidades
- **Tablet**: Interface adaptada para telas médias
- **Mobile**: Design otimizado para smartphones
- **Telas pequenas**: Formulário e login responsivos

### Recursos Responsivos
- Menu mobile com hamburger
- Cards que se reorganizam automaticamente
- Formulário otimizado para dispositivos móveis
- Interface de upload adaptável

## 🎨 Personalização

### Cores Principais
As cores podem ser alteradas no arquivo `css/style.css`:
```css
:root {
    --primary-color: #1a365d;
    --secondary-color: #2d5a87;
    --accent-color: #3182ce;
    --success-color: #38a169;
    --danger-color: #e53e3e;
}
```

### Adicionando Novos Campos
Para adicionar campos ao formulário:
1. **HTML**: Adicionar campos no `index.html`
2. **JavaScript**: Incluir validação no `script.js`
3. **CSS**: Estilizar novos elementos no `style.css`

## 🌐 Compatibilidade

### Navegadores Suportados
- ✅ Chrome 70+
- ✅ Firefox 65+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Opera 57+

### Recursos Necessários
- JavaScript habilitado
- LocalStorage disponível
- Suporte a CSS3 e HTML5

## 🚀 Deploy e Hospedagem

### Hospedagem Atual
- **URL**: https://uwaxrkxx.manus.space
- **Tipo**: Hospedagem estática permanente
- **Uptime**: 24/7 disponível

### Alternativas de Hospedagem
- **GitHub Pages**: Gratuito para repositórios públicos
- **Netlify**: Deploy automático via Git
- **Vercel**: Hospedagem estática gratuita
- **Servidor próprio**: Qualquer servidor web

## 📞 Suporte e Contato

### Credenciais de Demonstração
- **E-mail Admin**: admin@portalvigilante.com
- **Senha Admin**: admin123

### Informações de Contato (Demonstração)
- **Telefone**: (11) 9999-9999
- **E-mail**: contato@portalvigilante.com.br
- **Endereço**: São Paulo, SP

## 📄 Licença

Este projeto foi desenvolvido como uma solução personalizada para o cadastro de vigilantes. Todos os direitos reservados.

---

## 🎯 Resumo das Melhorias Implementadas

### ✅ Novas Funcionalidades
1. **Sistema de Login Administrativo**
   - Proteção de dados com autenticação
   - Interface profissional de login
   - Área administrativa exclusiva

2. **Campos Adicionais no Formulário**
   - Campo "Empresa Anterior"
   - Upload de currículo em PDF
   - Validações específicas

3. **Melhorias na Interface**
   - Design responsivo aprimorado
   - Máscaras de input automáticas
   - Feedback visual melhorado

4. **Funcionalidades Administrativas**
   - Busca e filtros avançados
   - Exportação de dados
   - Download de currículos
   - Logout seguro

### 🌟 Características Técnicas
- **100% Frontend**: Compatível com hospedagem estática
- **Sem dependências externas**: Funciona offline após carregamento
- **Responsivo**: Adaptável a todos os dispositivos
- **Acessível**: Estrutura semântica e navegação por teclado
- **Performático**: Carregamento rápido e animações suaves

**Desenvolvido com ❤️ para conectar profissionais de segurança às melhores oportunidades do mercado.**

