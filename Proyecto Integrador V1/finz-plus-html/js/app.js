// Finz+ - Sistema de Gestión Financiera
// Main Application JavaScript

class FinzPlus {
    constructor() {
        this.currentUser = null;
        this.currentPage = 'overview';
        this.transactions = [];
        this.budgets = [];
        this.savingsGoals = [];
        this.alerts = [];
        this.filters = {
            search: '',
            type: 'all',
            category: 'all',
            dateRange: 'all',
            startDate: '',
            endDate: '',
            minAmount: '',
            maxAmount: ''
        };
        
        this.init();
    }

    init() {
        this.loadSampleData();
        this.setupEventListeners();
        this.showLogin();
        this.updateDateTime();
        setInterval(() => this.updateDateTime(), 60000); // Update every minute
    }

    // Load sample data for demonstration
    loadSampleData() {
        // Sample transactions
        this.transactions = [
            {
                id: 1,
                description: 'Supermercado',
                amount: -85.50,
                category: 'Alimentación',
                date: '2024-01-15',
                type: 'expense',
                notes: 'Compras semanales'
            },
            {
                id: 2,
                description: 'Salario',
                amount: 2500.00,
                category: 'Ingresos',
                date: '2024-01-14',
                type: 'income',
                notes: 'Salario mensual'
            },
            {
                id: 3,
                description: 'Gasolina',
                amount: -45.00,
                category: 'Transporte',
                date: '2024-01-13',
                type: 'expense',
                notes: 'Tanque completo'
            },
            {
                id: 4,
                description: 'Compra urgente laptop',
                amount: -1200.00,
                category: 'Tecnología',
                date: '2024-01-12',
                type: 'expense',
                notes: 'Reparación equipo'
            },
            {
                id: 5,
                description: 'Restaurante caro',
                amount: -150.00,
                category: 'Alimentación',
                date: '2024-01-11',
                type: 'expense',
                notes: 'Cena especial'
            }
        ];

        // Sample budgets
        this.budgets = [
            {
                id: 1,
                category: 'Alimentación',
                allocated: 600,
                spent: 580,
                period: 'mensual',
                icon: '🍔'
            },
            {
                id: 2,
                category: 'Transporte',
                allocated: 300,
                spent: 320,
                period: 'mensual',
                icon: '🚗'
            },
            {
                id: 3,
                category: 'Vivienda',
                allocated: 1200,
                spent: 1200,
                period: 'mensual',
                icon: '🏠'
            },
            {
                id: 4,
                category: 'Tecnología',
                allocated: 200,
                spent: 1250,
                period: 'mensual',
                icon: '💻'
            }
        ];

        // Sample savings goals
        this.savingsGoals = [
            {
                id: 1,
                name: 'Fondo de Emergencia',
                target: 5000,
                current: 3200,
                deadline: '2024-02-15',
                category: 'emergency',
                icon: '🛡️'
            },
            {
                id: 2,
                name: 'Vacaciones 2024',
                target: 3000,
                current: 3000,
                deadline: '2024-07-15',
                category: 'travel',
                icon: '✈️'
            },
            {
                id: 3,
                name: 'Nuevo Laptop',
                target: 1500,
                current: 1500,
                deadline: '2024-01-30',
                category: 'technology',
                icon: '💻'
            },
            {
                id: 4,
                name: 'Curso de Inglés',
                target: 800,
                current: 200,
                deadline: '2024-02-01',
                category: 'education',
                icon: '📚'
            }
        ];

        // Generate smart alerts
        this.generateSmartAlerts();
    }

    // Generate smart alerts based on data
    generateSmartAlerts() {
        this.alerts = [];
        const today = new Date();

        // Budget alerts
        this.budgets.forEach(budget => {
            const percentage = (budget.spent / budget.allocated) * 100;
            if (percentage > 100) {
                this.alerts.push({
                    id: `budget-exceeded-${budget.id}`,
                    type: 'error',
                    title: `Presupuesto de ${budget.category} excedido`,
                    description: `Has gastado ${percentage.toFixed(1)}% de tu presupuesto mensual`,
                    amount: budget.spent - budget.allocated,
                    percentage: percentage,
                    category: budget.category,
                    date: today.toISOString(),
                    isRead: false
                });
            } else if (percentage > 80) {
                this.alerts.push({
                    id: `budget-warning-${budget.id}`,
                    type: 'warning',
                    title: `Presupuesto de ${budget.category} casi agotado`,
                    description: `Has usado ${percentage.toFixed(1)}% de tu presupuesto`,
                    percentage: percentage,
                    category: budget.category,
                    date: today.toISOString(),
                    isRead: false
                });
            }
        });

        // Savings goals alerts
        this.savingsGoals.forEach(goal => {
            const progress = (goal.current / goal.target) * 100;
            const daysLeft = Math.ceil((new Date(goal.deadline).getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
            
            if (progress >= 100) {
                this.alerts.push({
                    id: `goal-completed-${goal.id}`,
                    type: 'success',
                    title: `¡Meta de ahorro alcanzada!`,
                    description: `Felicidades, has completado tu meta: ${goal.name}`,
                    amount: goal.current,
                    percentage: 100,
                    category: 'Ahorros',
                    date: today.toISOString(),
                    isRead: false
                });
            } else if (daysLeft < 30 && progress < 80) {
                this.alerts.push({
                    id: `goal-deadline-${goal.id}`,
                    type: 'warning',
                    title: `Fecha límite approaching para ${goal.name}`,
                    description: `Quedan ${daysLeft} días y solo has alcanzado ${progress.toFixed(1)}% de tu meta`,
                    percentage: progress,
                    category: 'Ahorros',
                    date: today.toISOString(),
                    isRead: false
                });
            }
        });

        // Unusual transaction alerts
        const recentTransactions = this.transactions.filter(t => {
            const transactionDate = new Date(t.date);
            const daysDiff = Math.abs(today.getTime() - transactionDate.getTime()) / (1000 * 60 * 60 * 24);
            return daysDiff <= 7;
        });

        const averageExpense = recentTransactions
            .filter(t => t.amount < 0)
            .reduce((sum, t) => sum + Math.abs(t.amount), 0) / 
            recentTransactions.filter(t => t.amount < 0).length || 0;

        recentTransactions.forEach(transaction => {
            if (transaction.amount < 0 && Math.abs(transaction.amount) > averageExpense * 2) {
                this.alerts.push({
                    id: `large-expense-${transaction.id}`,
                    type: 'warning',
                    title: 'Gasto inusual detectado',
                    description: `${transaction.description}: $${Math.abs(transaction.amount).toFixed(2)} es mayor a tu promedio`,
                    amount: Math.abs(transaction.amount),
                    category: transaction.category,
                    date: transaction.date,
                    isRead: false
                });
            }
        });

        // Sort alerts by date
        this.alerts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }

    // Setup all event listeners
    setupEventListeners() {
        // Login form
        document.getElementById('loginFormElement')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Toggle password visibility
        document.getElementById('togglePassword')?.addEventListener('click', () => {
            this.togglePasswordVisibility('password', 'togglePassword');
        });

        // Show register form
        document.getElementById('showRegisterBtn')?.addEventListener('click', () => {
            this.showRegister();
        });

        // Register form navigation
        document.getElementById('prevBtn')?.addEventListener('click', () => {
            this.handleRegisterNavigation('prev');
        });

        document.getElementById('nextBtn')?.addEventListener('click', () => {
            this.handleRegisterNavigation('next');
        });

        // Register password toggles
        document.getElementById('toggleRegPassword')?.addEventListener('click', () => {
            this.togglePasswordVisibility('regPassword', 'toggleRegPassword');
        });

        document.getElementById('toggleConfirmPassword')?.addEventListener('click', () => {
            this.togglePasswordVisibility('confirmPassword', 'toggleConfirmPassword');
        });

        // Register form validation
        document.getElementById('regPassword')?.addEventListener('input', (e) => {
            this.validatePassword(e.target.value);
        });

        document.getElementById('confirmPassword')?.addEventListener('input', (e) => {
            this.validatePasswordConfirmation();
        });

        // Goals selection
        document.querySelectorAll('.goal-item').forEach(item => {
            item.addEventListener('click', () => {
                this.toggleGoalSelection(item);
            });
        });

        // Dashboard navigation
        document.querySelectorAll('[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateToPage(link.dataset.page);
            });
        });

        // Logout
        document.getElementById('logoutBtn')?.addEventListener('click', () => {
            this.handleLogout();
        });

        // Transaction modal
        document.getElementById('addTransactionBtn')?.addEventListener('click', () => {
            this.showTransactionModal();
        });

        document.getElementById('saveTransactionBtn')?.addEventListener('click', () => {
            this.saveTransaction();
        });

        // Transaction form validation
        document.getElementById('transactionForm')?.addEventListener('input', (e) => {
            this.updateTransactionPreview();
        });

        // Filter modal
        document.getElementById('filterBtn')?.addEventListener('click', () => {
            this.showFilterModal();
        });

        document.getElementById('applyFiltersBtn')?.addEventListener('click', () => {
            this.applyFilters();
        });

        document.getElementById('clearFiltersBtn')?.addEventListener('click', () => {
            this.clearFilters();
        });

        // Filter date range
        document.getElementById('filterDateRange')?.addEventListener('change', (e) => {
            this.toggleCustomDateRange(e.target.value);
        });

        // Toggle alerts
        document.getElementById('toggleAlerts')?.addEventListener('click', () => {
            this.toggleAllAlerts();
        });

        // Dashboard logo click
        document.getElementById('dashboardLogo')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.navigateToPage('overview');
        });
    }

    // Authentication Methods
    handleLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('loginError');
        const loginBtn = document.getElementById('loginBtn');

        // Show loading state
        loginBtn.querySelector('.btn-text').classList.add('d-none');
        loginBtn.querySelector('.spinner-border').classList.remove('d-none');
        loginBtn.disabled = true;

        // Simulate authentication
        setTimeout(() => {
            if (username === 'finz+' && password === 'admin123') {
                this.currentUser = { username, name: 'Usuario Demo' };
                this.showDashboard();
            } else {
                errorDiv.textContent = 'Usuario o contraseña incorrectos';
                errorDiv.classList.remove('d-none');
            }

            // Reset loading state
            loginBtn.querySelector('.btn-text').classList.remove('d-none');
            loginBtn.querySelector('.spinner-border').classList.add('d-none');
            loginBtn.disabled = false;
        }, 1000);
    }

    handleLogout() {
        this.currentUser = null;
        this.showLogin();
    }

    // UI Navigation Methods
    showLogin() {
        document.getElementById('authContainer').classList.remove('d-none');
        document.getElementById('dashboardContainer').classList.add('d-none');
        document.getElementById('loginForm').classList.remove('d-none');
        document.getElementById('registerForm').classList.add('d-none');
        
        // Reset form
        document.getElementById('loginFormElement').reset();
        document.getElementById('loginError').classList.add('d-none');
    }

    showRegister() {
        document.getElementById('loginForm').classList.add('d-none');
        document.getElementById('registerForm').classList.remove('d-none');
        this.currentRegisterStep = 1;
        this.updateRegisterProgress();
    }

    showDashboard() {
        document.getElementById('authContainer').classList.add('d-none');
        document.getElementById('dashboardContainer').classList.remove('d-none');
        
        this.updateSummaryCards();
        this.renderAlerts();
        this.navigateToPage('overview');
    }

    // Registration Methods
    currentRegisterStep = 1;

    handleRegisterNavigation(direction) {
        if (direction === 'prev') {
            if (this.currentRegisterStep === 1) {
                this.showLogin();
            } else {
                this.currentRegisterStep--;
                this.updateRegisterProgress();
            }
        } else if (direction === 'next') {
            if (this.validateCurrentStep()) {
                if (this.currentRegisterStep === 4) {
                    this.handleRegister();
                } else {
                    this.currentRegisterStep++;
                    this.updateRegisterProgress();
                }
            }
        }
    }

    validateCurrentStep() {
        let isValid = true;
        const currentStepElement = document.getElementById(`step${this.currentRegisterStep}`);
        
        // Remove previous validation
        currentStepElement.querySelectorAll('.is-invalid').forEach(el => {
            el.classList.remove('is-invalid');
        });

        switch (this.currentRegisterStep) {
            case 1:
                const firstName = document.getElementById('firstName');
                const lastName = document.getElementById('lastName');
                const email = document.getElementById('email');
                const phone = document.getElementById('phone');
                const birthDate = document.getElementById('birthDate');

                if (!firstName.value.trim()) {
                    firstName.classList.add('is-invalid');
                    isValid = false;
                }
                if (!lastName.value.trim()) {
                    lastName.classList.add('is-invalid');
                    isValid = false;
                }
                if (!email.value.trim() || !this.isValidEmail(email.value)) {
                    email.classList.add('is-invalid');
                    isValid = false;
                }
                if (!phone.value.trim()) {
                    phone.classList.add('is-invalid');
                    isValid = false;
                }
                if (!birthDate.value) {
                    birthDate.classList.add('is-invalid');
                    isValid = false;
                }
                break;

            case 2:
                const password = document.getElementById('regPassword');
                const confirmPassword = document.getElementById('confirmPassword');
                const securityQuestion = document.getElementById('securityQuestion');
                const securityAnswer = document.getElementById('securityAnswer');

                if (!this.isValidPassword(password.value)) {
                    password.classList.add('is-invalid');
                    isValid = false;
                }
                if (password.value !== confirmPassword.value) {
                    confirmPassword.classList.add('is-invalid');
                    isValid = false;
                }
                if (!securityQuestion.value) {
                    securityQuestion.classList.add('is-invalid');
                    isValid = false;
                }
                if (!securityAnswer.value.trim()) {
                    securityAnswer.classList.add('is-invalid');
                    isValid = false;
                }
                break;

            case 3:
                const monthlyIncome = document.getElementById('monthlyIncome');
                const selectedGoals = document.querySelectorAll('.goal-item.selected');

                if (!monthlyIncome.value) {
                    monthlyIncome.classList.add('is-invalid');
                    isValid = false;
                }
                if (selectedGoals.length === 0) {
                    isValid = false;
                    // Show error for goals
                    const goalsGrid = document.querySelector('.goals-grid');
                    goalsGrid.style.border = '2px solid #ef4444';
                    goalsGrid.style.borderRadius = '8px';
                    setTimeout(() => {
                        goalsGrid.style.border = '';
                        goalsGrid.style.borderRadius = '';
                    }, 3000);
                }
                break;

            case 4:
                const termsAccepted = document.getElementById('termsAccepted');
                const privacyAccepted = document.getElementById('privacyAccepted');

                if (!termsAccepted.checked) {
                    termsAccepted.classList.add('is-invalid');
                    isValid = false;
                }
                if (!privacyAccepted.checked) {
                    privacyAccepted.classList.add('is-invalid');
                    isValid = false;
                }
                break;
        }

        return isValid;
    }

    handleRegister() {
        // Simulate registration
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        
        this.currentUser = {
            username: document.getElementById('email').value,
            name: `${firstName} ${lastName}`
        };

        // Show success message
        const registerCard = document.querySelector('.register-card');
        registerCard.innerHTML = `
            <div class="text-center">
                <div class="mb-4">
                    <i class="bi bi-check-circle text-success" style="font-size: 4rem;"></i>
                </div>
                <h2 class="mb-3">¡Registro Exitoso!</h2>
                <p class="text-muted mb-4">Bienvenido a Finz+, ${this.currentUser.name}</p>
                <div class="spinner-border text-success" role="status">
                    <span class="visually-hidden">Cargando...</span>
                </div>
                <p class="text-muted small mt-3">Redirigiendo a tu dashboard...</p>
            </div>
        `;

        setTimeout(() => {
            this.showDashboard();
        }, 2000);
    }

    updateRegisterProgress() {
        const totalSteps = 4;
        const progressPercent = (this.currentRegisterStep / totalSteps) * 100;
        
        document.getElementById('currentStep').textContent = this.currentRegisterStep;
        document.getElementById('progressPercent').textContent = Math.round(progressPercent);
        document.getElementById('progressBar').style.width = `${progressPercent}%`;

        // Update step indicators
        document.querySelectorAll('.step-indicator').forEach((indicator, index) => {
            const step = index + 1;
            indicator.classList.remove('active', 'completed');
            
            if (step < this.currentRegisterStep) {
                indicator.classList.add('completed');
                indicator.innerHTML = '✓';
            } else if (step === this.currentRegisterStep) {
                indicator.classList.add('active');
                indicator.innerHTML = step;
            } else {
                indicator.innerHTML = step;
            }
        });

        // Show/hide steps
        document.querySelectorAll('.register-step').forEach((step, index) => {
            const stepNum = index + 1;
            step.classList.toggle('d-none', stepNum !== this.currentRegisterStep);
        });

        // Update navigation buttons
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const prevBtnText = document.getElementById('prevBtnText');
        const nextBtnText = document.getElementById('nextBtnText');

        if (this.currentRegisterStep === 1) {
            prevBtnText.textContent = 'Volver al Login';
        } else {
            prevBtnText.textContent = 'Anterior';
        }

        if (this.currentRegisterStep === 4) {
            nextBtnText.textContent = 'Crear Cuenta';
            nextBtn.innerHTML = '<span class="btn-text">Crear Cuenta</span><i class="bi bi-check-circle ms-2"></i>';
        } else {
            nextBtnText.textContent = 'Siguiente';
            nextBtn.innerHTML = '<span>Siguiente</span><i class="bi bi-arrow-right ms-2"></i>';
        }

        // Update summary for step 4
        if (this.currentRegisterStep === 4) {
            this.updateRegisterSummary();
        }
    }

    updateRegisterSummary() {
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const birthDate = document.getElementById('birthDate').value;
        const selectedGoals = Array.from(document.querySelectorAll('.goal-item.selected'))
            .map(item => item.querySelector('span').textContent);

        document.getElementById('summaryName').textContent = `${firstName} ${lastName}`;
        document.getElementById('summaryEmail').textContent = email;
        document.getElementById('summaryPhone').textContent = phone;
        document.getElementById('summaryBirthDate').textContent = new Date(birthDate).toLocaleDateString('es-ES');
        
        const goalsContainer = document.getElementById('summaryGoals');
        goalsContainer.innerHTML = selectedGoals.map(goal => 
            `<span class="badge bg-success me-1">${goal}</span>`
        ).join('');
    }

    // Utility Methods
    togglePasswordVisibility(inputId, buttonId) {
        const input = document.getElementById(inputId);
        const button = document.getElementById(buttonId);
        const icon = button.querySelector('i');
        
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('bi-eye');
            icon.classList.add('bi-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('bi-eye-slash');
            icon.classList.add('bi-eye');
        }
    }

    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    isValidPassword(password) {
        return password.length >= 8 && 
               /[a-z]/.test(password) && 
               /[A-Z]/.test(password) && 
               /\d/.test(password);
    }

    validatePassword(password) {
        const requirements = {
            length: password.length >= 8,
            lowercase: /[a-z]/.test(password),
            uppercase: /[A-Z]/.test(password),
            number: /\d/.test(password)
        };

        Object.keys(requirements).forEach(req => {
            const element = document.getElementById(`req-${req}`);
            const icon = element.querySelector('i');
            
            if (requirements[req]) {
                element.classList.add('valid');
                icon.classList.remove('bi-circle');
                icon.classList.add('bi-check-circle-fill');
                icon.style.color = 'var(--primary-color)';
            } else {
                element.classList.remove('valid');
                icon.classList.remove('bi-check-circle-fill');
                icon.classList.add('bi-circle');
                icon.style.color = '';
            }
        });

        return requirements.length && Object.values(requirements).every(Boolean);
    }

    validatePasswordConfirmation() {
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const confirmInput = document.getElementById('confirmPassword');
        
        if (confirmPassword && password !== confirmPassword) {
            confirmInput.classList.add('is-invalid');
        } else {
            confirmInput.classList.remove('is-invalid');
        }
    }

    toggleGoalSelection(goalElement) {
        goalElement.classList.toggle('selected');
    }

    // Dashboard Methods
    navigateToPage(page) {
        this.currentPage = page;
        
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-page="${page}"]`).classList.add('active');

        // Update page content
        this.updatePageContent(page);
    }

    updatePageContent(page) {
        const contentArea = document.getElementById('contentArea');
        const pageTitle = document.getElementById('pageTitle');
        const pageSubtitle = document.getElementById('pageSubtitle');

        switch (page) {
            case 'overview':
                pageTitle.textContent = 'Dashboard Financiero';
                pageSubtitle.textContent = 'Gestiona tus finanzas de manera inteligente';
                contentArea.innerHTML = this.renderOverviewContent();
                break;
            case 'savings':
                pageTitle.textContent = 'Metas de Ahorro';
                pageSubtitle.textContent = 'Administra tus objetivos financieros';
                contentArea.innerHTML = this.renderSavingsContent();
                break;
            case 'budgets':
                pageTitle.textContent = 'Presupuestos';
                pageSubtitle.textContent = 'Control de gastos por categoría';
                contentArea.innerHTML = this.renderBudgetsContent();
                break;
            case 'transactions':
                pageTitle.textContent = 'Transacciones';
                pageSubtitle.textContent = 'Historial completo de movimientos';
                contentArea.innerHTML = this.renderTransactionsContent();
                break;
        }
    }

    renderOverviewContent() {
        return `
            <div class="row">
                <div class="col-lg-6 mb-4">
                    <div class="card">
                        <div class="card-header">
                            <h5 class="mb-0"><i class="bi bi-target me-2"></i>Metas de Ahorro Recientes</h5>
                            <small class="text-muted">Tus objetivos financieros activos</small>
                        </div>
                        <div class="card-body">
                            ${this.savingsGoals.slice(0, 3).map(goal => {
                                const progress = (goal.current / goal.target) * 100;
                                const daysLeft = Math.ceil((new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                                return `
                                    <div class="mb-4">
                                        <div class="d-flex justify-content-between align-items-center mb-2">
                                            <div class="d-flex align-items-center">
                                                <span class="me-2">${goal.icon}</span>
                                                <strong>${goal.name}</strong>
                                            </div>
                                            <span class="badge ${progress >= 100 ? 'bg-success' : 'bg-secondary'}">
                                                ${progress >= 100 ? 'Completado' : 'En progreso'}
                                            </span>
                                        </div>
                                        <div class="progress goal-progress mb-2">
                                            <div class="progress-bar" style="width: ${Math.min(progress, 100)}%"></div>
                                        </div>
                                        <div class="d-flex justify-content-between">
                                            <small class="text-muted">$${goal.current.toLocaleString()} / $${goal.target.toLocaleString()}</small>
                                            <small class="text-muted">${progress.toFixed(1)}%</small>
                                        </div>
                                        <div class="mt-2">
                                            <small class="text-muted">Quedan ${daysLeft} días</small>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                </div>
                <div class="col-lg-6 mb-4">
                    <div class="card">
                        <div class="card-header">
                            <h5 class="mb-0"><i class="bi bi-wallet2 me-2"></i>Estado de Presupuestos</h5>
                            <small class="text-muted">Control de gastos por categoría</small>
                        </div>
                        <div class="card-body">
                            ${this.budgets.slice(0, 3).map(budget => {
                                const percentage = (budget.spent / budget.allocated) * 100;
                                const status = percentage > 100 ? 'danger' : percentage > 80 ? 'warning' : 'success';
                                return `
                                    <div class="budget-item">
                                        <div class="d-flex justify-content-between align-items-center mb-2">
                                            <div class="d-flex align-items-center">
                                                <span class="me-2">${budget.icon}</span>
                                                <strong>${budget.category}</strong>
                                            </div>
                                            <span class="badge bg-${status}">
                                                ${percentage > 100 ? 'Excedido' : 'Normal'}
                                            </span>
                                        </div>
                                        <div class="budget-progress">
                                            <div class="budget-progress-bar ${status}" style="width: ${Math.min(percentage, 100)}%"></div>
                                        </div>
                                        <div class="d-flex justify-content-between">
                                            <small class="text-muted">$${budget.spent.toLocaleString()} / $${budget.allocated.toLocaleString()}</small>
                                            <small class="text-muted">${percentage.toFixed(1)}%</small>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-12">
                    <div class="card">
                        <div class="card-header">
                            <h5 class="mb-0"><i class="bi bi-list-ul me-2"></i>Transacciones Recientes</h5>
                            <small class="text-muted">Últimos movimientos en tu cuenta</small>
                        </div>
                        <div class="card-body">
                            ${this.getFilteredTransactions().slice(0, 5).map(transaction => `
                                <div class="transaction-item">
                                    <div class="d-flex align-items-center">
                                        <div class="transaction-icon ${transaction.type}">
                                            ${this.getTransactionIcon(transaction.category)}
                                        </div>
                                        <div class="flex-grow-1 ms-3">
                                            <div class="fw-medium">${transaction.description}</div>
                                            <small class="text-muted">${transaction.category} • ${new Date(transaction.date).toLocaleDateString('es-ES')}</small>
                                        </div>
                                        <div class="text-end">
                                            <div class="transaction-amount ${transaction.type}">
                                                ${transaction.amount > 0 ? '+' : ''}$${Math.abs(transaction.amount).toFixed(2)}
                                            </div>
                                            <i class="bi bi-${transaction.amount > 0 ? 'arrow-up-right' : 'arrow-down-right'} text-${transaction.amount > 0 ? 'success' : 'danger'}"></i>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderSavingsContent() {
        return `
            <div class="row">
                <div class="col-12 mb-4">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <h4>Metas de Ahorro</h4>
                            <p class="text-muted">Gestiona tus objetivos financieros</p>
                        </div>
                        <button class="btn btn-success">
                            <i class="bi bi-plus-circle me-2"></i>Nueva Meta
                        </button>
                    </div>
                </div>
            </div>
            <div class="row">
                ${this.savingsGoals.map(goal => {
                    const progress = (goal.current / goal.target) * 100;
                    const daysLeft = Math.ceil((new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                    return `
                        <div class="col-lg-4 col-md-6 mb-4">
                            <div class="card h-100">
                                <div class="card-body">
                                    <div class="d-flex justify-content-between align-items-start mb-3">
                                        <div class="d-flex align-items-center">
                                            <span class="me-2 fs-4">${goal.icon}</span>
                                            <h5 class="card-title mb-0">${goal.name}</h5>
                                        </div>
                                        <span class="badge ${progress >= 100 ? 'bg-success' : 'bg-secondary'}">
                                            ${progress >= 100 ? 'Completado' : 'En progreso'}
                                        </span>
                                    </div>
                                    <div class="mb-3">
                                        <div class="d-flex justify-content-between mb-1">
                                            <small>Progreso</small>
                                            <small class="fw-medium">${progress.toFixed(1)}%</small>
                                        </div>
                                        <div class="progress goal-progress">
                                            <div class="progress-bar" style="width: ${Math.min(progress, 100)}%"></div>
                                        </div>
                                        <div class="d-flex justify-content-between mt-2">
                                            <small class="text-muted">$${goal.current.toLocaleString()}</small>
                                            <small class="text-muted">$${goal.target.toLocaleString()}</small>
                                        </div>
                                    </div>
                                    <div class="mb-3">
                                        <div class="d-flex justify-content-between">
                                            <small class="text-muted">Fecha límite</small>
                                            <small class="fw-medium">${new Date(goal.deadline).toLocaleDateString('es-ES')}</small>
                                        </div>
                                        <div class="d-flex justify-content-between">
                                            <small class="text-muted">Días restantes</small>
                                            <small class="fw-medium ${daysLeft < 30 ? 'text-warning' : 'text-success'}">${daysLeft} días</small>
                                        </div>
                                    </div>
                                    <div class="d-grid gap-2">
                                        <button class="btn btn-outline-primary btn-sm">
                                            <i class="bi bi-pencil me-1"></i>Editar
                                        </button>
                                        <button class="btn btn-outline-secondary btn-sm">
                                            <i class="bi bi-eye me-1"></i>Ver detalles
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    renderBudgetsContent() {
        return `
            <div class="row">
                <div class="col-12 mb-4">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <h4>Presupuestos</h4>
                            <p class="text-muted">Control de gastos por categoría</p>
                        </div>
                        <button class="btn btn-success">
                            <i class="bi bi-plus-circle me-2"></i>Nuevo Presupuesto
                        </button>
                    </div>
                </div>
            </div>
            <div class="row">
                ${this.budgets.map(budget => {
                    const percentage = (budget.spent / budget.allocated) * 100;
                    const remaining = budget.allocated - budget.spent;
                    const status = percentage > 100 ? 'danger' : percentage > 80 ? 'warning' : 'success';
                    return `
                        <div class="col-lg-6 col-xl-4 mb-4">
                            <div class="card h-100">
                                <div class="card-body">
                                    <div class="d-flex justify-content-between align-items-center mb-3">
                                        <div class="d-flex align-items-center">
                                            <span class="me-2 fs-4">${budget.icon}</span>
                                            <h5 class="card-title mb-0">${budget.category}</h5>
                                        </div>
                                        <span class="badge bg-${status}">
                                            ${percentage > 100 ? 'Excedido' : percentage > 80 ? 'Casi límite' : 'Normal'}
                                        </span>
                                    </div>
                                    <div class="mb-3">
                                        <div class="d-flex justify-content-between mb-1">
                                            <small>Uso del presupuesto</small>
                                            <small class="fw-medium">${percentage.toFixed(1)}%</small>
                                        </div>
                                        <div class="budget-progress">
                                            <div class="budget-progress-bar ${status}" style="width: ${Math.min(percentage, 100)}%"></div>
                                        </div>
                                    </div>
                                    <div class="row text-center mb-3">
                                        <div class="col-6">
                                            <div class="p-2 bg-light rounded">
                                                <small class="text-muted d-block">Asignado</small>
                                                <strong class="text-success">$${budget.allocated.toLocaleString()}</strong>
                                            </div>
                                        </div>
                                        <div class="col-6">
                                            <div class="p-2 bg-light rounded">
                                                <small class="text-muted d-block">Gastado</small>
                                                <strong class="text-danger">$${budget.spent.toLocaleString()}</strong>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="text-center p-3 bg-light rounded">
                                        <small class="text-muted d-block">Disponible</small>
                                        <strong class="${remaining > 0 ? 'text-success' : 'text-danger'}">
                                            $${Math.abs(remaining).toLocaleString()}
                                        </strong>
                                    </div>
                                    <div class="d-grid gap-2 mt-3">
                                        <button class="btn btn-outline-primary btn-sm">
                                            <i class="bi bi-pencil me-1"></i>Editar
                                        </button>
                                        <button class="btn btn-outline-secondary btn-sm">
                                            <i class="bi bi-graph-up me-1"></i>Ver detalles
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    renderTransactionsContent() {
        const filteredTransactions = this.getFilteredTransactions();
        return `
            <div class="row">
                <div class="col-12 mb-4">
                    <div class="card">
                        <div class="card-header">
                            <div class="d-flex justify-content-between align-items-center">
                                <div>
                                    <h5 class="mb-0">Historial de Transacciones</h5>
                                    <small class="text-muted">Todos tus movimientos financieros</small>
                                </div>
                                <div class="d-flex gap-2">
                                    <span class="badge bg-outline-secondary">Enero 2024</span>
                                    <span class="badge bg-outline-secondary">Todos</span>
                                </div>
                            </div>
                        </div>
                        <div class="card-body">
                            ${filteredTransactions.length > 0 ? filteredTransactions.map(transaction => `
                                <div class="transaction-item">
                                    <div class="d-flex align-items-center">
                                        <div class="transaction-icon ${transaction.type}">
                                            ${this.getTransactionIcon(transaction.category)}
                                        </div>
                                        <div class="flex-grow-1 ms-3">
                                            <div class="fw-medium">${transaction.description}</div>
                                            <small class="text-muted">${transaction.category} • ${new Date(transaction.date).toLocaleDateString('es-ES')}</small>
                                            ${transaction.notes ? `<div class="text-muted small mt-1">${transaction.notes}</div>` : ''}
                                        </div>
                                        <div class="text-end">
                                            <div class="transaction-amount ${transaction.type}">
                                                ${transaction.amount > 0 ? '+' : ''}$${Math.abs(transaction.amount).toFixed(2)}
                                            </div>
                                            <i class="bi bi-${transaction.amount > 0 ? 'arrow-up-right' : 'arrow-down-right'} text-${transaction.amount > 0 ? 'success' : 'danger'}"></i>
                                        </div>
                                    </div>
                                </div>
                            `).join('') : `
                                <div class="text-center py-5">
                                    <i class="bi bi-inbox text-muted" style="font-size: 3rem;"></i>
                                    <p class="text-muted mt-3">No se encontraron transacciones</p>
                                </div>
                            `}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getTransactionIcon(category) {
        const icons = {
            'Alimentación': '🍔',
            'Transporte': '🚗',
            'Vivienda': '🏠',
            'Salud': '🏥',
            'Educación': '📚',
            'Entretenimiento': '🎮',
            'Ropa': '👕',
            'Servicios': '💡',
            'Regalos': '🎁',
            'Ingresos': '💰',
            'Tecnología': '💻',
            'Otros': '📦'
        };
        return icons[category] || '📦';
    }

    // Transaction Methods
    showTransactionModal() {
        const modal = new bootstrap.Modal(document.getElementById('transactionModal'));
        
        // Set today's date as default
        document.getElementById('transactionDate').value = new Date().toISOString().split('T')[0];
        
        // Reset form
        document.getElementById('transactionForm').reset();
        document.getElementById('transactionPreview').classList.add('d-none');
        
        modal.show();
    }

    saveTransaction() {
        const description = document.getElementById('transactionDescription').value;
        const amount = parseFloat(document.getElementById('transactionAmount').value);
        const category = document.getElementById('transactionCategory').value;
        const date = document.getElementById('transactionDate').value;
        const notes = document.getElementById('transactionNotes').value;
        const type = document.querySelector('input[name="transactionType"]:checked').value;

        if (!description || !amount || !category || !date) {
            alert('Por favor completa todos los campos requeridos');
            return;
        }

        const transaction = {
            id: Date.now(),
            description,
            amount: type === 'income' ? amount : -amount,
            category,
            date,
            notes,
            type
        };

        this.transactions.unshift(transaction);
        
        // Close modal
        bootstrap.Modal.getInstance(document.getElementById('transactionModal')).hide();
        
        // Update UI
        this.updateSummaryCards();
        this.generateSmartAlerts();
        this.renderAlerts();
        this.updatePageContent(this.currentPage);
        
        // Show success message
        this.showToast('Transacción agregada exitosamente', 'success');
    }

    updateTransactionPreview() {
        const description = document.getElementById('transactionDescription').value;
        const amount = parseFloat(document.getElementById('transactionAmount').value);
        const category = document.getElementById('transactionCategory').value;
        const date = document.getElementById('transactionDate').value;
        const type = document.querySelector('input[name="transactionType"]:checked').value;

        if (description && amount && category && date) {
            document.getElementById('previewDescription').textContent = description;
            document.getElementById('previewCategory').textContent = category;
            document.getElementById('previewAmount').textContent = `${type === 'income' ? '+' : '-'}$${Math.abs(amount).toFixed(2)}`;
            document.getElementById('previewAmount').className = `fs-5 ${type === 'income' ? 'text-success' : 'text-danger'}`;
            document.getElementById('previewDate').textContent = new Date(date).toLocaleDateString('es-ES');
            document.getElementById('transactionPreview').classList.remove('d-none');
        } else {
            document.getElementById('transactionPreview').classList.add('d-none');
        }
    }

    // Filter Methods
    showFilterModal() {
        const modal = new bootstrap.Modal(document.getElementById('filterModal'));
        
        // Set current filter values
        document.getElementById('filterSearch').value = this.filters.search;
        document.getElementById('filterType').value = this.filters.type;
        document.getElementById('filterCategory').value = this.filters.category;
        document.getElementById('filterDateRange').value = this.filters.dateRange;
        document.getElementById('filterMinAmount').value = this.filters.minAmount;
        document.getElementById('filterMaxAmount').value = this.filters.maxAmount;
        
        this.toggleCustomDateRange(this.filters.dateRange);
        this.updateActiveFilters();
        
        modal.show();
    }

    applyFilters() {
        this.filters = {
            search: document.getElementById('filterSearch').value,
            type: document.getElementById('filterType').value,
            category: document.getElementById('filterCategory').value,
            dateRange: document.getElementById('filterDateRange').value,
            startDate: document.getElementById('filterStartDate').value,
            endDate: document.getElementById('filterEndDate').value,
            minAmount: document.getElementById('filterMinAmount').value,
            maxAmount: document.getElementById('filterMaxAmount').value
        };

        // Close modal
        bootstrap.Modal.getInstance(document.getElementById('filterModal')).hide();
        
        // Update content
        this.updatePageContent(this.currentPage);
        
        // Show filter status
        this.showToast('Filtros aplicados', 'success');
    }

    clearFilters() {
        this.filters = {
            search: '',
            type: 'all',
            category: 'all',
            dateRange: 'all',
            startDate: '',
            endDate: '',
            minAmount: '',
            maxAmount: ''
        };

        // Reset form
        document.getElementById('filterForm').reset();
        document.getElementById('customDateRange').classList.add('d-none');
        this.updateActiveFilters();
        
        // Update content
        this.updatePageContent(this.currentPage);
        
        // Show message
        this.showToast('Filtros eliminados', 'info');
    }

    toggleCustomDateRange(value) {
        const customRange = document.getElementById('customDateRange');
        if (value === 'custom') {
            customRange.classList.remove('d-none');
        } else {
            customRange.classList.add('d-none');
        }
    }

    updateActiveFilters() {
        const activeFiltersDiv = document.getElementById('activeFilters');
        const activeFiltersList = document.getElementById('activeFiltersList');
        
        const activeFilters = [];
        
        if (this.filters.search) activeFilters.push({ type: 'search', label: `Búsqueda: "${this.filters.search}"` });
        if (this.filters.type !== 'all') activeFilters.push({ type: 'type', label: `Tipo: ${this.filters.type === 'income' ? 'Ingresos' : 'Gastos'}` });
        if (this.filters.category !== 'all') activeFilters.push({ type: 'category', label: `Categoría: ${this.filters.category}` });
        if (this.filters.dateRange !== 'all') activeFilters.push({ type: 'dateRange', label: `Fechas: ${this.filters.dateRange}` });
        if (this.filters.minAmount) activeFilters.push({ type: 'minAmount', label: `Mínimo: $${this.filters.minAmount}` });
        if (this.filters.maxAmount) activeFilters.push({ type: 'maxAmount', label: `Máximo: $${this.filters.maxAmount}` });
        
        if (activeFilters.length > 0) {
            activeFiltersDiv.classList.remove('d-none');
            activeFiltersList.innerHTML = activeFilters.map(filter => `
                <span class="filter-badge">
                    ${filter.label}
                    <span class="remove-filter" onclick="app.removeFilter('${filter.type}')">
                        <i class="bi bi-x"></i>
                    </span>
                </span>
            `).join('');
        } else {
            activeFiltersDiv.classList.add('d-none');
        }
    }

    removeFilter(filterType) {
        this.filters[filterType] = filterType === 'type' || filterType === 'category' || filterType === 'dateRange' ? 'all' : '';
        this.updateActiveFilters();
        this.updatePageContent(this.currentPage);
    }

    getFilteredTransactions() {
        return this.transactions.filter(transaction => {
            // Search filter
            if (this.filters.search && !transaction.description.toLowerCase().includes(this.filters.search.toLowerCase())) {
                return false;
            }
            
            // Type filter
            if (this.filters.type !== 'all' && transaction.type !== this.filters.type) {
                return false;
            }
            
            // Category filter
            if (this.filters.category !== 'all' && transaction.category !== this.filters.category) {
                return false;
            }
            
            // Amount filter
            if (this.filters.minAmount && Math.abs(transaction.amount) < parseFloat(this.filters.minAmount)) {
                return false;
            }
            if (this.filters.maxAmount && Math.abs(transaction.amount) > parseFloat(this.filters.maxAmount)) {
                return false;
            }
            
            return true;
        });
    }

    // Alert Methods
    renderAlerts() {
        const alertsContainer = document.getElementById('alertsContainer');
        const alertCount = document.getElementById('alertCount');
        const unreadAlerts = this.alerts.filter(alert => !alert.isRead);
        
        if (this.alerts.length === 0) {
            alertsContainer.innerHTML = `
                <div class="text-center py-5">
                    <i class="bi bi-shield-check text-muted" style="font-size: 3rem;"></i>
                    <p class="text-muted mt-3">No hay alertas activas</p>
                    <p class="text-muted small">Tu situación financiera se ve saludable</p>
                </div>
            `;
            alertCount.textContent = '0 nuevas';
            alertCount.style.display = 'none';
        } else {
            const displayAlerts = this.alerts.slice(0, 3);
            alertsContainer.innerHTML = displayAlerts.map(alert => this.renderAlert(alert)).join('');
            alertCount.textContent = `${unreadAlerts.length} nuevas`;
            alertCount.style.display = 'inline-block';
        }
    }

    renderAlert(alert) {
        const iconMap = {
            error: 'bi-x-circle',
            warning: 'bi-exclamation-triangle',
            success: 'bi-check-circle',
            info: 'bi-info-circle'
        };

        return `
            <div class="alert-item ${alert.type}">
                <div class="d-flex align-items-start">
                    <i class="bi ${iconMap[alert.type]} me-3 fs-5"></i>
                    <div class="flex-grow-1">
                        <div class="d-flex justify-content-between align-items-start">
                            <div>
                                <h6 class="mb-1">${alert.title}</h6>
                                <p class="mb-2">${alert.description}</p>
                                ${alert.amount ? `<p class="mb-2 fw-medium">${alert.amount > 0 ? '+' : '-'}$${Math.abs(alert.amount).toFixed(2)}</p>` : ''}
                                ${alert.percentage ? `
                                    <div class="progress" style="height: 6px;">
                                        <div class="progress-bar bg-${alert.type === 'error' ? 'danger' : alert.type}" style="width: ${Math.min(alert.percentage, 100)}%"></div>
                                    </div>
                                ` : ''}
                            </div>
                            <div class="text-end">
                                <small class="text-muted">${new Date(alert.date).toLocaleDateString('es-ES')}</small>
                                <div class="mt-2">
                                    <button class="btn btn-sm btn-outline-secondary" onclick="app.markAlertAsRead('${alert.id}')">
                                        Marcar leído
                                    </button>
                                    <button class="btn btn-sm btn-outline-danger" onclick="app.dismissAlert('${alert.id}')">
                                        <i class="bi bi-x"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    toggleAllAlerts() {
        const alertsContainer = document.getElementById('alertsContainer');
        const toggleBtn = document.getElementById('toggleAlerts');
        
        if (toggleBtn.textContent === 'Ver todas') {
            alertsContainer.innerHTML = this.alerts.map(alert => this.renderAlert(alert)).join('');
            toggleBtn.textContent = 'Ver menos';
        } else {
            this.renderAlerts();
            toggleBtn.textContent = 'Ver todas';
        }
    }

    markAlertAsRead(alertId) {
        const alert = this.alerts.find(a => a.id === alertId);
        if (alert) {
            alert.isRead = true;
            this.renderAlerts();
        }
    }

    dismissAlert(alertId) {
        this.alerts = this.alerts.filter(a => a.id !== alertId);
        this.renderAlerts();
    }

    // Summary Cards Update
    updateSummaryCards() {
        const totalSaved = this.savingsGoals.reduce((sum, goal) => sum + goal.current, 0);
        const totalGoals = this.savingsGoals.reduce((sum, goal) => sum + goal.target, 0);
        const totalBudget = this.budgets.reduce((sum, budget) => sum + budget.allocated, 0);
        const totalSpent = this.budgets.reduce((sum, budget) => sum + budget.spent, 0);
        const available = totalBudget - totalSpent;

        document.getElementById('totalSaved').textContent = `$${totalSaved.toLocaleString()}`;
        document.getElementById('totalGoals').textContent = `$${totalGoals.toLocaleString()}`;
        document.getElementById('monthlyBudget').textContent = `$${totalBudget.toLocaleString()}`;
        document.getElementById('available').textContent = `$${available.toLocaleString()}`;
    }

    // Utility Methods
    updateDateTime() {
        const now = new Date();
        const monthYear = now.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
        document.getElementById('currentMonth').textContent = monthYear.charAt(0).toUpperCase() + monthYear.slice(1);
    }

    showToast(message, type = 'info') {
        // Create toast container if it doesn't exist
        let toastContainer = document.getElementById('toastContainer');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'toastContainer';
            toastContainer.className = 'position-fixed top-0 end-0 p-3';
            toastContainer.style.zIndex = '9999';
            document.body.appendChild(toastContainer);
        }

        const toastId = `toast-${Date.now()}`;
        const toastHtml = `
            <div id="${toastId}" class="toast align-items-center text-white bg-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'primary'} border-0" role="alert">
                <div class="d-flex">
                    <div class="toast-body">
                        ${message}
                    </div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
                </div>
            </div>
        `;

        toastContainer.insertAdjacentHTML('beforeend', toastHtml);
        
        const toastElement = document.getElementById(toastId);
        const toast = new bootstrap.Toast(toastElement);
        toast.show();

        // Remove toast element after it's hidden
        toastElement.addEventListener('hidden.bs.toast', () => {
            toastElement.remove();
        });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new FinzPlus();
});