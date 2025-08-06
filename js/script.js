// Banco de dados simulado (LocalStorage)
class VigilanteDB {
    constructor() {
        this.dbKey = 'vigilantes_db';
        this.initDB();
    }

    initDB() {
        if (!localStorage.getItem(this.dbKey)) {
            localStorage.setItem(this.dbKey, JSON.stringify([]));
        }
    }

    getAll() {
        return JSON.parse(localStorage.getItem(this.dbKey) || '[]');
    }

    add(vigilante) {
        const vigilantes = this.getAll();
        vigilante.id = Date.now().toString();
        vigilante.dataCadastro = new Date().toISOString();
        vigilantes.push(vigilante);
        localStorage.setItem(this.dbKey, JSON.stringify(vigilantes));
        return vigilante;
    }

    findByEmail(email) {
        const vigilantes = this.getAll();
        return vigilantes.find(v => v.email === email);
    }

    count() {
        return this.getAll().length;
    }

    search(query) {
        const vigilantes = this.getAll();
        if (!query) return vigilantes;
        
        const searchTerm = query.toLowerCase();
        return vigilantes.filter(v => 
            v.nomeCompleto.toLowerCase().includes(searchTerm) ||
            v.formacao.toLowerCase().includes(searchTerm) ||
            (v.experiencia && v.experiencia.toLowerCase().includes(searchTerm)) ||
            v.disponibilidade.toLowerCase().includes(searchTerm) ||
            (v.empresaAnterior && v.empresaAnterior.toLowerCase().includes(searchTerm))
        );
    }

    filter(filters) {
        let vigilantes = this.getAll();
        
        if (filters.formacao) {
            vigilantes = vigilantes.filter(v => v.formacao === filters.formacao);
        }
        
        if (filters.disponibilidade) {
            vigilantes = vigilantes.filter(v => v.disponibilidade === filters.disponibilidade);
        }
        
        return vigilantes;
    }

    exportToJSON() {
        const vigilantes = this.getAll();
        const dataStr = JSON.stringify(vigilantes, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `vigilantes_${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);
    }
}

// Sistema de Autenticação Administrativo
class AdminAuth {
    constructor() {
        this.tokenKey = 'admin_token';
        this.adminCredentials = {
            email: 'admin@portalvigilante.com',
            password: 'admin123'
        };
    }

    login(email, password) {
        if (email === this.adminCredentials.email && password === this.adminCredentials.password) {
            const token = this.generateToken();
            localStorage.setItem(this.tokenKey, token);
            return { success: true, token };
        }
        return { success: false, error: 'Credenciais inválidas' };
    }

    logout() {
        localStorage.removeItem(this.tokenKey);
    }

    isLoggedIn() {
        const token = localStorage.getItem(this.tokenKey);
        return token && this.verifyToken(token);
    }

    generateToken() {
        const timestamp = Date.now();
        const randomStr = Math.random().toString(36).substring(2);
        return btoa(`${this.adminCredentials.email}:${timestamp}:${randomStr}`);
    }

    verifyToken(token) {
        try {
            const decoded = atob(token);
            const parts = decoded.split(':');
            return parts[0] === this.adminCredentials.email;
        } catch {
            return false;
        }
    }
}

// Classe principal da aplicação
class VigilanteApp {
    constructor() {
        this.db = new VigilanteDB();
        this.auth = new AdminAuth();
        this.currentStep = 1;
        this.maxSteps = 3;
        this.formData = {};
        this.selectedFile = null;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateStats();
        this.checkAdminAuth();
        this.setupFormValidation();
        this.setupSmoothScrolling();
        this.setupFileUpload();
    }

    setupEventListeners() {
        // Navegação do formulário
        document.getElementById('btnProximo').addEventListener('click', () => this.nextStep());
        document.getElementById('btnAnterior').addEventListener('click', () => this.prevStep());
        document.getElementById('btnSubmit').addEventListener('click', (e) => this.submitForm(e));
        
        // Modal
        document.getElementById('closeModal').addEventListener('click', () => this.closeModal());
        
        // Login administrativo
        document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('btnLogout').addEventListener('click', () => this.handleLogout());
        
        // Busca e filtros (só funcionam se admin estiver logado)
        document.getElementById('searchInput').addEventListener('input', (e) => {
            if (this.auth.isLoggedIn()) {
                this.searchVigilantes(e.target.value);
            }
        });
        document.getElementById('filtroFormacao').addEventListener('change', () => {
            if (this.auth.isLoggedIn()) {
                this.applyFilters();
            }
        });
        document.getElementById('filtroDisponibilidade').addEventListener('change', () => {
            if (this.auth.isLoggedIn()) {
                this.applyFilters();
            }
        });
        
        // Exportar dados
        document.getElementById('btnExportar').addEventListener('click', () => {
            if (this.auth.isLoggedIn()) {
                this.exportData();
            }
        });
        
        // Menu mobile
        document.querySelector('.nav-toggle').addEventListener('click', () => this.toggleMobileMenu());
        
        // Máscaras de input
        this.setupInputMasks();
    }

    setupFileUpload() {
        const fileInput = document.getElementById('curriculo');
        const uploadLabel = document.querySelector('.file-upload-label');
        const uploadText = document.querySelector('.file-upload-text');
        const uploadInfo = document.querySelector('.file-upload-info');
        const fileName = document.querySelector('.file-name');
        const removeBtn = document.querySelector('.remove-file');

        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                if (file.type === 'application/pdf' && file.size <= 5 * 1024 * 1024) { // 5MB limit
                    this.selectedFile = file;
                    uploadLabel.style.display = 'none';
                    uploadInfo.style.display = 'flex';
                    fileName.textContent = file.name;
                } else {
                    alert('Por favor, selecione um arquivo PDF de até 5MB.');
                    fileInput.value = '';
                }
            }
        });

        removeBtn.addEventListener('click', () => {
            fileInput.value = '';
            this.selectedFile = null;
            uploadLabel.style.display = 'flex';
            uploadInfo.style.display = 'none';
        });
    }

    setupInputMasks() {
        // Máscara para CPF
        const cpfInput = document.getElementById('cpf');
        cpfInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            e.target.value = value;
        });

        // Máscara para telefone
        const telefoneInput = document.getElementById('telefone');
        telefoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{2})(\d)/, '($1) $2');
            value = value.replace(/(\d{4,5})(\d{4})$/, '$1-$2');
            e.target.value = value;
        });
    }

    setupFormValidation() {
        const form = document.getElementById('vigilanteForm');
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Validação básica de campo obrigatório
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'Este campo é obrigatório';
        }

        // Validações específicas
        switch (field.type) {
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (value && !emailRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'E-mail inválido';
                }
                break;
            
            case 'tel':
                const phoneRegex = /^\(\d{2}\) \d{4,5}-\d{4}$/;
                if (value && !phoneRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Telefone inválido';
                }
                break;
            
            case 'number':
                if (field.id === 'altura') {
                    const altura = parseInt(value);
                    if (value && (altura < 140 || altura > 220)) {
                        isValid = false;
                        errorMessage = 'Altura deve estar entre 140 e 220 cm';
                    }
                }
                break;
        }

        // CPF validation (mais flexível para demonstração)
        if (field.id === 'cpf' && value) {
            const cpfNumbers = value.replace(/\D/g, '');
            if (cpfNumbers.length !== 11) {
                isValid = false;
                errorMessage = 'CPF deve ter 11 dígitos';
            }
        }

        // Email duplicado
        if (field.id === 'email' && value && isValid) {
            if (this.db.findByEmail(value)) {
                isValid = false;
                errorMessage = 'Este e-mail já está cadastrado';
            }
        }

        this.showFieldValidation(field, isValid, errorMessage);
        return isValid;
    }

    showFieldValidation(field, isValid, message) {
        this.clearFieldError(field);
        
        if (!isValid) {
            field.classList.add('error');
            const errorDiv = document.createElement('div');
            errorDiv.className = 'field-error';
            errorDiv.textContent = message;
            field.parentNode.appendChild(errorDiv);
        }
    }

    clearFieldError(field) {
        field.classList.remove('error');
        const errorDiv = field.parentNode.querySelector('.field-error');
        if (errorDiv) {
            errorDiv.remove();
        }
    }

    nextStep() {
        if (this.validateCurrentStep()) {
            this.saveCurrentStepData();
            
            if (this.currentStep < this.maxSteps) {
                this.currentStep++;
                this.updateFormStep();
                
                if (this.currentStep === 3) {
                    this.showConfirmationData();
                }
            }
        }
    }

    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateFormStep();
        }
    }

    validateCurrentStep() {
        const currentStepDiv = document.querySelector(`.form-step[data-step="${this.currentStep}"]`);
        const requiredFields = currentStepDiv.querySelectorAll('input[required], select[required], textarea[required]');
        
        let isValid = true;
        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });
        
        return isValid;
    }

    saveCurrentStepData() {
        const currentStepDiv = document.querySelector(`.form-step[data-step="${this.currentStep}"]`);
        const fields = currentStepDiv.querySelectorAll('input, select, textarea');
        
        fields.forEach(field => {
            if (field.type === 'file') {
                // Para arquivos, salvar informações do arquivo selecionado
                if (this.selectedFile) {
                    this.formData[field.name] = {
                        name: this.selectedFile.name,
                        size: this.selectedFile.size,
                        type: this.selectedFile.type
                    };
                }
            } else {
                this.formData[field.name] = field.value;
            }
        });
    }

    updateFormStep() {
        // Atualizar steps visuais
        document.querySelectorAll('.form-step').forEach(step => {
            step.classList.remove('active');
        });
        document.querySelector(`.form-step[data-step="${this.currentStep}"]`).classList.add('active');
        
        // Atualizar progress bar
        const progressFill = document.querySelector('.progress-fill');
        const progressPercentage = (this.currentStep / this.maxSteps) * 100;
        progressFill.style.width = `${progressPercentage}%`;
        
        // Atualizar steps numerados
        document.querySelectorAll('.step').forEach((step, index) => {
            step.classList.remove('active', 'completed');
            if (index + 1 < this.currentStep) {
                step.classList.add('completed');
            } else if (index + 1 === this.currentStep) {
                step.classList.add('active');
            }
        });
        
        // Atualizar botões
        const btnAnterior = document.getElementById('btnAnterior');
        const btnProximo = document.getElementById('btnProximo');
        const btnSubmit = document.getElementById('btnSubmit');
        
        btnAnterior.style.display = this.currentStep > 1 ? 'inline-flex' : 'none';
        btnProximo.style.display = this.currentStep < this.maxSteps ? 'inline-flex' : 'none';
        btnSubmit.style.display = this.currentStep === this.maxSteps ? 'inline-flex' : 'none';
    }

    showConfirmationData() {
        const confirmationDiv = document.getElementById('dadosConfirmacao');
        
        const formatters = {
            sexo: (value) => value.charAt(0).toUpperCase() + value.slice(1),
            formacao: (value) => {
                const formacoes = {
                    'ensino-fundamental': 'Ensino Fundamental',
                    'ensino-medio': 'Ensino Médio',
                    'ensino-superior': 'Ensino Superior',
                    'pos-graduacao': 'Pós-graduação'
                };
                return formacoes[value] || value;
            },
            experiencia: (value) => {
                const experiencias = {
                    'sem-experiencia': 'Sem experiência',
                    '1-2-anos': '1 a 2 anos',
                    '3-5-anos': '3 a 5 anos',
                    '6-10-anos': '6 a 10 anos',
                    'mais-10-anos': 'Mais de 10 anos'
                };
                return experiencias[value] || value;
            },
            disponibilidade: (value) => {
                const disponibilidades = {
                    'diurno': 'Diurno',
                    'noturno': 'Noturno',
                    'ambos': 'Ambos os turnos',
                    'fins-semana': 'Fins de semana',
                    'integral': 'Integral'
                };
                return disponibilidades[value] || value;
            },
            dataNascimento: (value) => new Date(value).toLocaleDateString('pt-BR'),
            dataReciclagem: (value) => new Date(value).toLocaleDateString('pt-BR'),
            altura: (value) => `${value} cm`
        };
        
        const labels = {
            nomeCompleto: 'Nome Completo',
            email: 'E-mail',
            telefone: 'Telefone',
            cpf: 'CPF',
            dataNascimento: 'Data de Nascimento',
            sexo: 'Sexo',
            altura: 'Altura',
            endereco: 'Endereço',
            formacao: 'Formação',
            dataReciclagem: 'Data da Última Reciclagem',
            experiencia: 'Experiência',
            empresaAnterior: 'Empresa Anterior',
            disponibilidade: 'Disponibilidade',
            curriculo: 'Currículo',
            observacoes: 'Observações'
        };
        
        let html = '';
        
        // Dados Pessoais
        html += '<h4><i class="fas fa-user"></i> Dados Pessoais</h4>';
        ['nomeCompleto', 'email', 'telefone', 'cpf', 'dataNascimento', 'sexo', 'altura', 'endereco'].forEach(field => {
            if (this.formData[field]) {
                const value = formatters[field] ? formatters[field](this.formData[field]) : this.formData[field];
                html += `<p><strong>${labels[field]}:</strong> <span>${value}</span></p>`;
            }
        });
        
        // Dados Profissionais
        html += '<h4 style="margin-top: 2rem;"><i class="fas fa-briefcase"></i> Dados Profissionais</h4>';
        ['formacao', 'dataReciclagem', 'experiencia', 'empresaAnterior', 'disponibilidade'].forEach(field => {
            if (this.formData[field]) {
                const value = formatters[field] ? formatters[field](this.formData[field]) : this.formData[field];
                html += `<p><strong>${labels[field]}:</strong> <span>${value}</span></p>`;
            }
        });
        
        // Currículo
        if (this.formData.curriculo && this.formData.curriculo.name) {
            html += `<p><strong>${labels.curriculo}:</strong> <span>${this.formData.curriculo.name}</span></p>`;
        }
        
        // Observações
        if (this.formData.observacoes) {
            html += `<p><strong>${labels.observacoes}:</strong> <span>${this.formData.observacoes}</span></p>`;
        }
        
        confirmationDiv.innerHTML = html;
    }

    async submitForm(e) {
        e.preventDefault();
        
        const submitBtn = document.getElementById('btnSubmit');
        const originalText = submitBtn.innerHTML;
        
        // Loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Salvando...';
        submitBtn.disabled = true;
        
        try {
            // Simular delay de rede
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Processar arquivo se existir
            if (this.selectedFile) {
                const fileData = await this.fileToBase64(this.selectedFile);
                this.formData.curriculoData = fileData;
            }
            
            // Salvar no banco de dados
            const vigilante = this.db.add(this.formData);
            
            // Mostrar modal de sucesso
            this.showSuccessModal();
            
            // Resetar formulário
            this.resetForm();
            
            // Atualizar estatísticas
            this.updateStats();
            
        } catch (error) {
            console.error('Erro ao salvar:', error);
            alert('Erro ao salvar os dados. Tente novamente.');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    fileToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    }

    showSuccessModal() {
        document.getElementById('successModal').style.display = 'block';
    }

    closeModal() {
        document.getElementById('successModal').style.display = 'none';
    }

    resetForm() {
        document.getElementById('vigilanteForm').reset();
        this.currentStep = 1;
        this.formData = {};
        this.selectedFile = null;
        this.updateFormStep();
        
        // Resetar upload de arquivo
        document.querySelector('.file-upload-label').style.display = 'flex';
        document.querySelector('.file-upload-info').style.display = 'none';
        
        // Limpar erros
        document.querySelectorAll('.field-error').forEach(error => error.remove());
        document.querySelectorAll('.error').forEach(field => field.classList.remove('error'));
    }

    updateStats() {
        const totalCadastros = this.db.count();
        document.getElementById('totalCadastros').textContent = totalCadastros;
    }

    // Métodos de autenticação administrativa
    checkAdminAuth() {
        if (this.auth.isLoggedIn()) {
            this.showAdminSection();
        } else {
            this.showLoginSection();
        }
    }

    showLoginSection() {
        document.getElementById('loginSection').style.display = 'block';
        document.getElementById('adminSection').style.display = 'none';
    }

    showAdminSection() {
        document.getElementById('loginSection').style.display = 'none';
        document.getElementById('adminSection').style.display = 'block';
        this.loadVigilantes();
    }

    handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        const result = this.auth.login(email, password);
        
        if (result.success) {
            this.showAdminSection();
        } else {
            alert(result.error);
        }
    }

    handleLogout() {
        this.auth.logout();
        this.showLoginSection();
        
        // Limpar campos de busca
        document.getElementById('searchInput').value = '';
        document.getElementById('filtroFormacao').value = '';
        document.getElementById('filtroDisponibilidade').value = '';
    }

    loadVigilantes() {
        const vigilantes = this.db.getAll();
        this.renderVigilantes(vigilantes);
    }

    renderVigilantes(vigilantes) {
        const container = document.getElementById('dadosLista');
        const emptyState = document.getElementById('emptyState');
        
        if (vigilantes.length === 0) {
            container.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }
        
        emptyState.style.display = 'none';
        
        const html = vigilantes.map(vigilante => {
            const iniciais = vigilante.nomeCompleto.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
            const idade = this.calculateAge(vigilante.dataNascimento);
            
            const formatters = {
                formacao: {
                    'ensino-fundamental': 'Ensino Fundamental',
                    'ensino-medio': 'Ensino Médio',
                    'ensino-superior': 'Ensino Superior',
                    'pos-graduacao': 'Pós-graduação'
                },
                experiencia: {
                    'sem-experiencia': 'Sem experiência',
                    '1-2-anos': '1-2 anos',
                    '3-5-anos': '3-5 anos',
                    '6-10-anos': '6-10 anos',
                    'mais-10-anos': '10+ anos'
                },
                disponibilidade: {
                    'diurno': 'Diurno',
                    'noturno': 'Noturno',
                    'ambos': 'Ambos turnos',
                    'fins-semana': 'Fins de semana',
                    'integral': 'Integral'
                }
            };
            
            return `
                <div class="vigilante-card fade-in">
                    <div class="vigilante-header">
                        <div class="vigilante-avatar">${iniciais}</div>
                        <div class="vigilante-info">
                            <h3>${vigilante.nomeCompleto}</h3>
                            <p>${vigilante.email}</p>
                        </div>
                    </div>
                    <div class="vigilante-details">
                        <div class="detail-item">
                            <i class="fas fa-phone"></i>
                            <span>${vigilante.telefone}</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-birthday-cake"></i>
                            <span>${idade} anos</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-ruler-vertical"></i>
                            <span>${vigilante.altura} cm</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-graduation-cap"></i>
                            <span>${formatters.formacao[vigilante.formacao] || vigilante.formacao}</span>
                        </div>
                        ${vigilante.experiencia ? `
                        <div class="detail-item">
                            <i class="fas fa-briefcase"></i>
                            <span>${formatters.experiencia[vigilante.experiencia] || vigilante.experiencia}</span>
                        </div>
                        ` : ''}
                        ${vigilante.empresaAnterior ? `
                        <div class="detail-item">
                            <i class="fas fa-building"></i>
                            <span>${vigilante.empresaAnterior}</span>
                        </div>
                        ` : ''}
                        <div class="detail-item">
                            <i class="fas fa-clock"></i>
                            <span>${formatters.disponibilidade[vigilante.disponibilidade] || vigilante.disponibilidade}</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-calendar-check"></i>
                            <span>Reciclagem: ${new Date(vigilante.dataReciclagem).toLocaleDateString('pt-BR')}</span>
                        </div>
                        ${vigilante.curriculoData ? `
                        <div class="curriculo-info">
                            <a href="${vigilante.curriculoData}" download="${vigilante.curriculo?.name || 'curriculo.pdf'}" class="curriculo-link">
                                <i class="fas fa-file-pdf"></i>
                                Baixar Currículo
                            </a>
                        </div>
                        ` : ''}
                    </div>
                </div>
            `;
        }).join('');
        
        container.innerHTML = html;
    }

    calculateAge(birthDate) {
        const today = new Date();
        const birth = new Date(birthDate);
        let age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        
        return age;
    }

    searchVigilantes(query) {
        if (!this.auth.isLoggedIn()) return;
        
        const vigilantes = this.db.search(query);
        this.renderVigilantes(vigilantes);
    }

    applyFilters() {
        if (!this.auth.isLoggedIn()) return;
        
        const formacao = document.getElementById('filtroFormacao').value;
        const disponibilidade = document.getElementById('filtroDisponibilidade').value;
        const searchQuery = document.getElementById('searchInput').value;
        
        let vigilantes = this.db.filter({ formacao, disponibilidade });
        
        if (searchQuery) {
            vigilantes = vigilantes.filter(v => 
                v.nomeCompleto.toLowerCase().includes(searchQuery.toLowerCase()) ||
                v.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (v.empresaAnterior && v.empresaAnterior.toLowerCase().includes(searchQuery.toLowerCase()))
            );
        }
        
        this.renderVigilantes(vigilantes);
    }

    exportData() {
        if (!this.auth.isLoggedIn()) return;
        
        this.db.exportToJSON();
    }

    toggleMobileMenu() {
        const navMenu = document.querySelector('.nav-menu');
        navMenu.classList.toggle('active');
    }

    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// CSS adicional para validação de campos
const additionalCSS = `
.field-error {
    color: var(--danger-color);
    font-size: 0.875rem;
    margin-top: 0.25rem;
    display: flex;
    align-items: center;
    gap: 0.25rem;
}

.field-error::before {
    content: '⚠';
}

.form-group input.error,
.form-group select.error,
.form-group textarea.error {
    border-color: var(--danger-color);
    box-shadow: 0 0 0 3px rgba(229, 62, 62, 0.1);
}

.nav-menu.active {
    display: flex;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--primary-color);
    flex-direction: column;
    padding: 1rem;
    box-shadow: var(--shadow-lg);
}

@media (max-width: 768px) {
    .nav-menu {
        display: none;
    }
}
`;

// Adicionar CSS adicional
const style = document.createElement('style');
style.textContent = additionalCSS;
document.head.appendChild(style);

// Inicializar aplicação quando DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    window.vigilanteApp = new VigilanteApp();
});

// Adicionar dados de exemplo para demonstração
window.addEventListener('load', () => {
    const db = new VigilanteDB();
    
    // Se não há dados, adicionar alguns exemplos
    if (db.count() === 0) {
        const exemploVigilantes = [
            {
                nomeCompleto: "João Silva Santos",
                email: "joao.silva@email.com",
                telefone: "(11) 99999-9999",
                cpf: "123.456.789-00",
                dataNascimento: "1985-03-15",
                sexo: "masculino",
                altura: "175",
                endereco: "Rua das Flores, 123 - São Paulo, SP",
                formacao: "ensino-medio",
                dataReciclagem: "2024-01-15",
                experiencia: "3-5-anos",
                empresaAnterior: "Segurança Total Ltda",
                disponibilidade: "noturno",
                observacoes: "Experiência em segurança patrimonial e portaria."
            },
            {
                nomeCompleto: "Maria Oliveira Costa",
                email: "maria.oliveira@email.com",
                telefone: "(11) 88888-8888",
                cpf: "987.654.321-00",
                dataNascimento: "1990-07-22",
                sexo: "feminino",
                altura: "165",
                endereco: "Av. Paulista, 456 - São Paulo, SP",
                formacao: "ensino-superior",
                dataReciclagem: "2024-02-10",
                experiencia: "1-2-anos",
                empresaAnterior: "Vigilância Moderna S.A.",
                disponibilidade: "diurno",
                observacoes: "Formação em Segurança Pública, curso de primeiros socorros."
            }
        ];
        
        exemploVigilantes.forEach(vigilante => {
            db.add(vigilante);
        });
        
        // Atualizar a interface
        setTimeout(() => {
            const app = window.vigilanteApp;
            if (app) {
                app.updateStats();
            }
        }, 100);
    }
});

