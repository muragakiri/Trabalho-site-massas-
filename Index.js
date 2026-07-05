document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. SISTEMA DE ALTERNAÇÃO DE TEMA (LIGHT/DARK MODE)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const modeIcon = themeToggleBtn.querySelector('.mode-icon');
    
    // Verifica se já havia preferência salva, senão assume Light como padrão
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    atualizarIconeTema(currentTheme);

    themeToggleBtn.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        let newTheme = theme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        atualizarIconeTema(newTheme);
    });

    function atualizarIconeTema(tema) {
        if (tema === 'dark') {
            modeIcon.textContent = '☀️';
        } else {
            modeIcon.textContent = '🌙';
        }
    }

    /* ==========================================================================
       2. SCROLL REVEAL ANIMATIONS & FIXED NAVBAR
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const navbar = document.querySelector('.navbar');
    const backToTopBtn = document.getElementById('back-to-top');

    const handleScroll = () => {
        const scrollPos = window.scrollY;

        // Controle da Navbar Fixa ao rolar
        if (scrollPos > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Controle do botão Voltar ao Topo
        if (scrollPos > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }

        // Ativação dos elementos ocultos no Scroll
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            if (elementTop < windowHeight * 0.85) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Executa uma vez no início

    // Evento para voltar ao topo de forma limpa
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ==========================================================================
       3. CALCULADORA INTERATIVA (PORÇÕES E INSUMOS)
       ========================================================================== */
    const btnCalcular = document.getElementById('btn-calcular');
    const numPessoasInput = document.getElementById('num-pessoas');
    const tipoRefeicaoSelect = document.getElementById('tipo-refeicao');
    const resultadoBox = document.getElementById('resultado-calculadora');

    btnCalcular.addEventListener('click', () => {
        const pessoas = parseInt(numPessoasInput.value);
        const estilo = tipoRefeicaoSelect.value;

        if (isNaN(pessoas) || pessoas < 1) {
            alert('Por favor, insira um número válido de pessoas.');
            return;
        }

        let gramasPorPessoa = 120;
        if (estilo === 'entrada') gramasPorPessoa = 80;
        if (estilo === 'banquete') gramasPorPessoa = 150;

        // Cálculos matemáticos
        const totalMassa = pessoas * gramasPorPessoa;
        const totalMolho = Math.round(totalMassa * 1.5); // Proporção áurea de molho
        const totalAgua = pessoas * 1; // 1 litro por pessoa/100g ideal

        // Exibição dos resultados na tela
        document.getElementById('res-massa').textContent = totalMassa;
        document.getElementById('res-molho').textContent = totalMolho;
        document.getElementById('res-agua').textContent = totalAgua;

        resultadoBox.classList.remove('hidden');
    });

    /* ==========================================================================
       4. COMPARADOR DINÂMICO DE VARIÁVEIS
       ========================================================================== */
    const massaSelect = document.getElementById('massa-select');
    const compTitulo = document.getElementById('comp-titulo');
    const compDesc = document.getElementById('comp-desc');
    const fillLeveza = document.getElementById('fill-leveza');
    const fillRetencao = document.getElementById('fill-retencao');

    const perfisMassa = {
        fresca: {
            titulo: "Massa Fresca com Ovos",
            desc: "Rica, leve e incrivelmente macia. Absorve molhos delicados à base de manteiga ou natas com perfeição.",
            leveza: "95%",
            retencao: "80%"
        },
        grano: {
            titulo: "Massa de Grano Duro (Seca)",
            desc: "Firme, resistente e ideal para o ponto perfeitamente al dente. Combina magnificamente com molhos pesados, oleosos ou à base de carnes.",
            leveza: "70%",
            retencao: "95%"
        },
        integral: {
            titulo: "Massa Integral",
            desc: "Rica em fibras, traz um sabor mais terroso e rústico ao prato. Excelente com molhos de vegetais, cogumelos silvestres e pestos.",
            leveza: "60%",
            retencao: "85%"
        }
    };

    massaSelect.addEventListener('change', (e) => {
        const escolha = e.target.value;
        const dados = perfisMassa[escolha];

        if (dados) {
            compTitulo.textContent = dados.titulo;
            compDesc.textContent = dados.desc;
            fillLeveza.style.width = dados.leveza;
            fillRetencao.style.width = dados.retencao;
        }
    });

    /* ==========================================================================
       5. CONTADORES NUMÉRICOS ANIMADOS (AO ROLAR)
       ========================================================================== */
    const counters = document.querySelectorAll('.counter-number');
    let animated = false;

    const animarContadores = () => {
        if (animated) return;

        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const speed = 200; // Quanto maior, mais lento
            const increment = target / speed;

            const updateCount = () => {
                const count = +counter.innerText;
                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(updateCount, 10);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
        animated = true;
    };

    // Monitora o scroll para ativar o contador na hora certa
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animarContadores();
            }
        });
    }, { threshold: 0.5 });

    const countersSection = document.querySelector('.counters-wrapper');
    if (countersSection) {
        observer.observe(countersSection);
    }
});
