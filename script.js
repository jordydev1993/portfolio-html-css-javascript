// Portfolio Enhanced JavaScript with Advanced Features
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== THEME MANAGEMENT =====
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const currentTheme = localStorage.getItem('theme') || 'dark';
    
    // Set initial theme
    body.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
    
    // Theme toggle functionality
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        showToast(`Switched to ${newTheme} theme!`, 'success');
    });
    
    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
    
    // ===== PROGRESS BAR =====
    const progressBar = document.getElementById('progressBar');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        progressBar.style.width = scrollPercent + '%';
    });
    
    // ===== SMOOTH SCROLLING =====
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== PORTFOLIO FILTERS =====
    const filterButtons = document.querySelectorAll('.filter-btn');
    const workItems = document.querySelectorAll('.work-item');
    const searchInput = document.getElementById('portfolioSearch');
    
    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter items
            filterPortfolioItems(filter, searchInput.value);
        });
    });
    
    // Search functionality
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        
        filterPortfolioItems(activeFilter, searchTerm);
    });
    
    function filterPortfolioItems(category, searchTerm) {
        workItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            const itemTags = item.getAttribute('data-tags').toLowerCase();
            const itemTitle = item.querySelector('h3').textContent.toLowerCase();
            
            const matchesCategory = category === 'all' || itemCategory === category;
            const matchesSearch = searchTerm === '' || 
                                itemTitle.includes(searchTerm) || 
                                itemTags.includes(searchTerm);
            
            if (matchesCategory && matchesSearch) {
                item.style.display = 'block';
                item.style.animation = 'fadeIn 0.5s ease';
            } else {
                item.style.display = 'none';
            }
        });
    }
    
    // ===== PROJECT MODAL =====
    const projectModal = document.getElementById('projectModal');
    const modalClose = document.getElementById('modalClose');
    const viewProjectBtns = document.querySelectorAll('.view-project-btn');
    
    console.log('Modal elements found:', {
        modal: projectModal,
        close: modalClose,
        buttons: viewProjectBtns.length
    });
    
    // Project data
    const projectData = {
        project1: {
            title: 'E-Commerce Platform',
            description: 'A modern, responsive e-commerce platform built with React and Node.js. Features include user authentication, product management, shopping cart, payment integration, and admin dashboard.',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
            technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe'],
            duration: '3 months',
            client: 'TechCorp Inc.',
            liveLink: '#',
            githubLink: '#'
        },
        project2: {
            title: 'Fitness Tracker App',
            description: 'iOS fitness tracking application with HealthKit integration. Tracks workouts, nutrition, and provides personalized insights and progress analytics.',
            image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=200&fit=crop',
            technologies: ['Swift', 'iOS', 'HealthKit', 'Core Data', 'UIKit'],
            duration: '4 months',
            client: 'FitLife Solutions',
            liveLink: '#',
            githubLink: '#'
        },
        project3: {
            title: 'Tech Startup Brand',
            description: 'Complete brand identity design including logo, color palette, typography, and marketing materials. Created a cohesive visual language for the company.',
            image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=200&h=200&fit=crop',
            technologies: ['Adobe Illustrator', 'Photoshop', 'Brand Strategy', 'Visual Design'],
            duration: '2 months',
            client: 'InnovateTech',
            liveLink: '#',
            githubLink: '#'
        },
        project4: {
            title: 'Dashboard Design',
            description: 'Modern admin dashboard with intuitive user experience. Features data visualization, user management, and responsive design for all devices.',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=200&fit=crop',
            technologies: ['Figma', 'UI/UX Design', 'Prototyping', 'Design Systems'],
            duration: '1.5 months',
            client: 'DataViz Corp',
            liveLink: '#',
            githubLink: '#'
        },
        project5: {
            title: 'API Dashboard',
            description: 'Vue.js application for API management and monitoring. Provides real-time analytics, endpoint testing, and comprehensive documentation.',
            image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=200&fit=crop',
            technologies: ['Vue.js', 'JavaScript', 'API Integration', 'REST', 'GraphQL'],
            duration: '2.5 months',
            client: 'APIMaster',
            liveLink: '#',
            githubLink: '#'
        },
        project6: {
            title: 'Social Media App',
            description: 'Android social media application with modern Material Design principles. Features include user profiles, content sharing, and real-time messaging.',
            image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=200&h=200&fit=crop',
            technologies: ['Android', 'Kotlin', 'Material Design', 'Firebase', 'Jetpack'],
            duration: '5 months',
            client: 'SocialConnect',
            liveLink: '#',
            githubLink: '#'
        }
    };
    
    // Open modal
    viewProjectBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('View Project button clicked!');
            
            const projectId = this.getAttribute('data-project');
            const project = projectData[projectId];
            
            console.log('Project data:', { projectId, project });
            
            if (project) {
                openProjectModal(project);
            } else {
                console.error('Project not found:', projectId);
            }
        });
    });
    
    // Close modal
    modalClose.addEventListener('click', closeProjectModal);
    
    // Close modal on outside click
    projectModal.addEventListener('click', function(e) {
        if (e.target === projectModal) {
            closeProjectModal();
        }
    });
    
    // Close modal on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && projectModal.classList.contains('active')) {
            closeProjectModal();
        }
    });
    
    function openProjectModal(project) {
        console.log('Opening modal for project:', project.title);
        
        try {
            document.getElementById('modalTitle').textContent = project.title;
            document.getElementById('modalImage').src = project.image;
            document.getElementById('modalDescription').innerHTML = `<p>${project.description}</p>`;
            document.getElementById('modalDuration').textContent = project.duration;
            document.getElementById('modalClient').textContent = project.client;
            document.getElementById('modalLiveLink').href = project.liveLink;
            document.getElementById('modalGithubLink').href = project.githubLink;
            
            // Update technologies
            const techTags = document.getElementById('modalTechTags');
            techTags.innerHTML = project.technologies.map(tech => 
                `<span class="tag">${tech}</span>`
            ).join('');
            
            projectModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            console.log('Modal opened successfully');
        } catch (error) {
            console.error('Error opening modal:', error);
        }
    }
    
    function closeProjectModal() {
        projectModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // ===== TOAST NOTIFICATIONS =====
    function showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        toastContainer.appendChild(toast);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
    
    // ===== LOADING SPINNER =====
    function showLoading() {
        const spinner = document.getElementById('loadingSpinner');
        if (spinner) {
            spinner.classList.add('active');
            console.log('Loading spinner shown');
        } else {
            console.error('Loading spinner element not found');
        }
    }
    
    function hideLoading() {
        const spinner = document.getElementById('loadingSpinner');
        if (spinner) {
            spinner.classList.remove('active');
            console.log('Loading spinner hidden');
        }
    }
    
    // ===== CURSOR FOLLOWER =====
    const cursorFollower = document.getElementById('cursorFollower');
    
    document.addEventListener('mousemove', function(e) {
        cursorFollower.style.left = e.clientX - 10 + 'px';
        cursorFollower.style.top = e.clientY - 10 + 'px';
    });
    
    // Show cursor follower on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .work-item, .filter-btn');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            cursorFollower.classList.add('active');
            cursorFollower.style.transform = 'scale(1.5)';
        });
        
        element.addEventListener('mouseleave', function() {
            cursorFollower.classList.remove('active');
            cursorFollower.style.transform = 'scale(1)';
        });
    });
    
    // ===== ANIMATIONS ON SCROLL =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animations
    const animatedElements = document.querySelectorAll('.expertise-card, .skill-card, .work-item, .testimonial-card, .blog-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // ===== NAVIGATION ACTIVE STATE =====
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveNav() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    
    // ===== ENHANCED HOVER EFFECTS =====
    const cards = document.querySelectorAll('.expertise-card, .skill-card, .work-item, .testimonial-card, .blog-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // ===== PARALLAX EFFECTS =====
    const hero = document.querySelector('.hero');
    const profileContainer = document.querySelector('.profile-container');
    
    if (hero && profileContainer) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            if (scrolled < hero.offsetHeight) {
                profileContainer.style.transform = `translateY(${rate}px)`;
            }
        });
    }
    
    // ===== FORM VALIDATION =====
    const newsletterForm = document.querySelector('.newsletter');
    const newsletterInput = document.querySelector('.newsletter-input');
    const newsletterBtn = document.querySelector('.newsletter-btn');
    
    if (newsletterForm && newsletterBtn) {
        newsletterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const email = newsletterInput.value.trim();
            
            if (email && isValidEmail(email)) {
                showLoading();
                
                // Simulate API call
                setTimeout(() => {
                    hideLoading();
                    newsletterBtn.textContent = 'Enviado!';
                    newsletterBtn.style.background = '#4CAF50';
                    newsletterInput.value = '';
                    showToast('¡Newsletter suscrito exitosamente!', 'success');
                    
                    setTimeout(() => {
                        newsletterBtn.textContent = 'Send';
                        newsletterBtn.style.background = '';
                    }, 3000);
                }, 1500);
            } else {
                newsletterInput.style.borderColor = '#ff4444';
                showToast('Por favor ingresa un email válido', 'error');
                
                setTimeout(() => {
                    newsletterInput.style.borderColor = '';
                }, 3000);
            }
        });
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // ===== BACK TO TOP BUTTON =====
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--accent-purple);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        font-size: 1.2rem;
        box-shadow: 0 4px 15px rgba(106, 13, 173, 0.3);
    `;
    
    document.body.appendChild(backToTopBtn);
    
    // Show/hide back to top button
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ===== KEYBOARD NAVIGATION =====
    document.addEventListener('keydown', function(e) {
        // WASD navigation
        if (e.key === 'w' || e.key === 'W') {
            window.scrollBy({ top: -100, behavior: 'smooth' });
        }
        if (e.key === 's' || e.key === 'S') {
            window.scrollBy({ top: 100, behavior: 'smooth' });
        }
        if (e.key === 'a' || e.key === 'A') {
            window.scrollBy({ left: -100, behavior: 'smooth' });
        }
        if (e.key === 'd' || e.key === 'D') {
            window.scrollBy({ left: 100, behavior: 'smooth' });
        }
        
        // Arrow key navigation
        if (e.key === 'ArrowUp') {
            window.scrollBy({ top: -100, behavior: 'smooth' });
        }
        if (e.key === 'ArrowDown') {
            window.scrollBy({ top: 100, behavior: 'smooth' });
        }
    });
    
    // ===== PERFORMANCE OPTIMIZATION =====
    // Lazy loading for images
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // ===== PARTICLE SYSTEM =====
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Particle class
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(106, 13, 173, ${this.opacity})`;
            ctx.fill();
        }
    }
    
    // Create particles
    const particles = [];
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Animation loop
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        // Connect nearby particles
        particles.forEach((particle, index) => {
            for (let j = index + 1; j < particles.length; j++) {
                const dx = particle.x - particles[j].x;
                const dy = particle.y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(106, 13, 173, ${0.1 * (1 - distance / 100)})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    // Start particle animation
    animateParticles();
    
    // ===== SKILLS ANIMATION =====
    function animateSkills() {
        const skillBars = document.querySelectorAll('.skill-progress');
        
        skillBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            
            setTimeout(() => {
                bar.style.width = width;
            }, Math.random() * 1000);
        });
    }
    
    // ===== TIMELINE ANIMATION =====
    function animateTimeline() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        timelineItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.8s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }
    
    // ===== INITIALIZATION =====
    // Show welcome toast
    setTimeout(() => {
        showToast('¡Bienvenido a mi portfolio! 🎉', 'success');
    }, 1000);
    
    // Initialize portfolio with all items visible
    filterPortfolioItems('all', '');
    
    // Animate skills and timeline when they come into view
    const skillsSection = document.querySelector('.skills');
    const timelineSection = document.querySelector('.timeline');
    
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkills();
                skillsObserver.unobserve(entry.target);
            }
        });
    });
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateTimeline();
                timelineObserver.unobserve(entry.target);
            }
        });
    });
    
    if (skillsSection) skillsObserver.observe(skillsSection);
    if (timelineSection) timelineObserver.observe(timelineSection);
    
    console.log('🎨 Portfolio Enhanced JavaScript Loaded Successfully!');
    
    // ===== TEST FUNCTIONS =====
    // Test modal functionality
    window.testModal = function() {
        console.log('Testing modal functionality...');
        const project = projectData.project1;
        if (project) {
            openProjectModal(project);
        }
    };
    
    // Test loading spinner
    window.testLoading = function() {
        console.log('Testing loading spinner...');
        showLoading();
        setTimeout(() => {
            hideLoading();
        }, 2000);
    };
    
    // Test toast notifications
    window.testToast = function() {
        console.log('Testing toast notifications...');
        showToast('Test toast message', 'success');
    };
    
    console.log('Test functions available: testModal(), testLoading(), testToast()');
});

// ===== UTILITY FUNCTIONS =====
function addScrollAnimation() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animate');
        }
    });
}

// Call animation function on scroll
window.addEventListener('scroll', addScrollAnimation);

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .work-item {
        animation: fadeIn 0.5s ease;
    }
`;
document.head.appendChild(style);
