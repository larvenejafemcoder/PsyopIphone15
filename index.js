// Main Application
class iPhoneWebsite {
    constructor() {
        this.currentModelIndex = 0;
        this.currentCarouselIndex = 0;
        this.currentSize = "small";
        this.isPlaying = true;
        this.carouselInterval = null;
        this.rotation = 0;
        
        // Video files configuration
        this.videos = {
            hero: 'public/videos/hero.mp4',
            smallHero: 'public/videos/smallHero.mp4',
            explore: 'public/videos/explore.mp4',
            frame: 'public/videos/frame.mp4',
            highlights: [
                'public/videos/highlight-first.mp4',
                'public/videos/highlight-sec.mp4',
                'public/videos/highlight-third.mp4',
                'public/videos/highlight-fourth.mp4'
            ]
        };
        
        // Models data
        this.models = [
            {
                title: "iPhone 15 Pro in Natural Titanium",
                color: ["#8F8A81", "#ffe7b9", "#6f6c64"],
                name: "Natural Titanium"
            },
            {
                title: "iPhone 15 Pro in Blue Titanium",
                color: ["#53596E", "#6395ff", "#21242e"],
                name: "Blue Titanium"
            },
            {
                title: "iPhone 15 Pro in White Titanium",
                color: ["#C9C8C2", "#ffffff", "#C9C8C2"],
                name: "White Titanium"
            },
            {
                title: "iPhone 15 Pro in Black Titanium",
                color: ["#454749", "#3b3b3b", "#181819"],
                name: "Black Titanium"
            }
        ];
        
        // Highlight slides data
        this.highlightSlides = [
            {
                id: 1,
                textLists: [
                    "Enter A17 Pro.",
                    "Game‑changing chip.",
                    "Groundbreaking performance."
                ],
                video: this.videos.highlights[0],
                videoDuration: 4
            },
            {
                id: 2,
                textLists: [
                    "Titanium.",
                    "So strong. So light. So Pro."
                ],
                video: this.videos.highlights[1],
                videoDuration: 5
            },
            {
                id: 3,
                textLists: [
                    "iPhone 15 Pro Max has the",
                    "longest optical zoom in",
                    "iPhone ever. Far out."
                ],
                video: this.videos.highlights[2],
                videoDuration: 2
            },
            {
                id: 4,
                textLists: [
                    "All-new Action button.",
                    "What will yours do?."
                ],
                video: this.videos.highlights[3],
                videoDuration: 3.63
            }
        ];
        
        // Footer links
        this.footerLinks = [
            "Privacy Policy",
            "Terms of Use",
            "Sales Policy",
            "Legal",
            "Site Map"
        ];
        
        this.init();
    }
    
    init() {
        this.setupHero();
        this.setupCarousel();
        this.setupModelViewer();
        this.setupFeatures();
        this.setupHowItWorks();
        this.setupFooter();
        this.setupAnimations();
        this.setupEventListeners();
        this.setupResponsiveVideo();
    }
    
    setupHero() {
        // Animate hero elements
        gsap.to("#hero-title", {
            opacity: 1,
            duration: 1,
            delay: 0.5,
            ease: "power2.out"
        });
        
        gsap.to("#cta", {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: 1,
            ease: "power2.out"
        });
        
        // Set initial video based on screen size
        this.updateHeroVideo();
    }
    
    updateHeroVideo() {
        const video = document.getElementById('hero-video');
        const source = video.querySelector('source');
        
        if (window.innerWidth < 760) {
            source.src = this.videos.smallHero;
        } else {
            source.src = this.videos.hero;
        }
        
        video.load();
        video.play().catch(e => {
            console.log('Video autoplay prevented:', e);
            this.addVideoPlayButton(video);
        });
    }
    
    addVideoPlayButton(video) {
        const container = video.parentElement;
        const playButton = document.createElement('button');
        playButton.className = 'video-play-btn';
        playButton.innerHTML = '<i class="fas fa-play"></i>';
        playButton.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.7);
            border: none;
            width: 80px;
            height: 80px;
            border-radius: 50%;
            color: white;
            font-size: 2rem;
            cursor: pointer;
            z-index: 10;
        `;
        
        playButton.addEventListener('click', () => {
            video.play();
            playButton.remove();
        });
        
        container.style.position = 'relative';
        container.appendChild(playButton);
    }
    
    setupCarousel() {
        const track = document.getElementById('carousel-track');
        const indicators = document.getElementById('carousel-indicators');
        
        // Create carousel slides
        this.highlightSlides.forEach((slide, index) => {
            // Create slide
            const slideEl = document.createElement('div');
            slideEl.className = 'carousel-slide';
            slideEl.innerHTML = `
                <div class="video-container">
                    <video playsinline preload="auto" muted loop>
                        <source src="${slide.video}" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>
                    <div class="video-text">
                        ${slide.textLists.map(text => `<p>${text}</p>`).join('')}
                    </div>
                </div>
            `;
            track.appendChild(slideEl);
            
            // Create indicator
            const indicator = document.createElement('div');
            indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
            indicator.dataset.index = index;
            indicator.addEventListener('click', () => this.goToSlide(index));
            indicators.appendChild(indicator);
        });
        
        // Start carousel autoplay
        this.startCarousel();
    }
    
    startCarousel() {
        this.carouselInterval = setInterval(() => {
            if (this.isPlaying) {
                this.nextSlide();
            }
        }, 5000);
    }
    
    nextSlide() {
        const nextIndex = (this.currentCarouselIndex + 1) % this.highlightSlides.length;
        this.goToSlide(nextIndex);
    }
    
    goToSlide(index) {
        this.currentCarouselIndex = index;
        const track = document.getElementById('carousel-track');
        const indicators = document.querySelectorAll('.indicator');
        const videos = document.querySelectorAll('.carousel-slide video');
        
        // Update track position
        track.style.transform = `translateX(-${index * 100}%)`;
        
        // Update indicators
        indicators.forEach((indicator, i) => {
            indicator.classList.toggle('active', i === index);
        });
        
        // Control videos
        videos.forEach((video, i) => {
            if (i === index && this.isPlaying) {
                video.play().catch(e => console.log('Video play failed:', e));
            } else {
                video.pause();
                video.currentTime = 0;
            }
        });
    }
    
    setupModelViewer() {
        // Setup color picker
        const colorPicker = document.getElementById('colorPicker');
        this.models.forEach((model, index) => {
            const colorOption = document.createElement('div');
            colorOption.className = `color-option ${index === 0 ? 'active' : ''}`;
            colorOption.style.backgroundColor = model.color[0];
            colorOption.dataset.index = index;
            colorOption.addEventListener('click', () => this.selectModel(index));
            colorPicker.appendChild(colorOption);
        });
        
        // Initialize model viewer
        this.createModelView();
        
        // Setup size toggle
        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const size = btn.dataset.value;
                this.selectSize(size);
            });
        });
    }
    
    createModelView() {
        const modelViewer = document.getElementById('modelViewer');
        modelViewer.innerHTML = '';
        
        const model = this.models[this.currentModelIndex];
        
        // Create phone model
        const phoneModel = document.createElement('div');
        phoneModel.className = 'phone-3d-model';
        phoneModel.style.cssText = `
            width: 100%;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            perspective: 1000px;
        `;
        
        const phone = document.createElement('div');
        phone.className = 'phone-3d';
        phone.style.cssText = `
            width: ${this.currentSize === 'small' ? '250px' : '300px'};
            height: ${this.currentSize === 'small' ? '500px' : '600px'};
            background: linear-gradient(135deg, ${model.color[0]} 0%, ${model.color[2]} 100%);
            border-radius: 40px;
            position: relative;
            transform-style: preserve-3d;
            transform: rotateY(${this.rotation}deg);
            transition: transform 0.3s ease;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        `;
        
        // Create phone screen
        const screen = document.createElement('div');
        screen.style.cssText = `
            position: absolute;
            top: 20px;
            left: 10px;
            right: 10px;
            bottom: 20px;
            background: #000;
            border-radius: 30px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            color: white;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            overflow: hidden;
        `;
        
        screen.innerHTML = `
            <h2 style="font-size: 2rem; margin-bottom: 1rem;">iPhone 15 Pro</h2>
            <p style="font-size: 1.25rem; opacity: 0.8;">${model.name}</p>
        `;
        
        // Create camera notch
        const camera = document.createElement('div');
        camera.style.cssText = `
            position: absolute;
            top: 15px;
            left: 50%;
            transform: translateX(-50%);
            width: 60px;
            height: 25px;
            background: ${model.color[2]};
            border-radius: 15px;
            display: flex;
            justify-content: center;
            align-items: center;
        `;
        
        const cameraLens = document.createElement('div');
        cameraLens.style.cssText = `
            width: 12px;
            height: 12px;
            background: #333;
            border-radius: 50%;
        `;
        
        camera.appendChild(cameraLens);
        
        // Add drag rotation
        let isDragging = false;
        let startX = 0;
        
        phone.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.clientX;
        });
        
        phone.addEventListener('touchstart', (e) => {
            isDragging = true;
            startX = e.touches[0].clientX;
        });
        
        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            
            const deltaX = e.clientX - startX;
            this.rotation = deltaX * 0.5;
            phone.style.transform = `rotateY(${this.rotation}deg)`;
        });
        
        document.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            
            const deltaX = e.touches[0].clientX - startX;
            this.rotation = deltaX * 0.5;
            phone.style.transform = `rotateY(${this.rotation}deg)`;
        });
        
        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
        
        document.addEventListener('touchend', () => {
            isDragging = false;
        });
        
        // Assemble phone
        phone.appendChild(camera);
        phone.appendChild(screen);
        phoneModel.appendChild(phone);
        modelViewer.appendChild(phoneModel);
        
        // Add lighting effects
        this.addModelLighting(phoneModel);
    }
    
    addModelLighting(container) {
        const light1 = document.createElement('div');
        light1.style.cssText = `
            position: absolute;
            top: 20%;
            left: 20%;
            width: 200px;
            height: 200px;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
            filter: blur(40px);
            pointer-events: none;
        `;
        
        const light2 = document.createElement('div');
        light2.style.cssText = `
            position: absolute;
            bottom: 20%;
            right: 20%;
            width: 150px;
            height: 150px;
            background: radial-gradient(circle, rgba(100, 100, 255, 0.05) 0%, transparent 70%);
            filter: blur(30px);
            pointer-events: none;
        `;
        
        container.appendChild(light1);
        container.appendChild(light2);
    }
    
    selectModel(index) {
        this.currentModelIndex = index;
        
        // Update active color
        document.querySelectorAll('.color-option').forEach((option, i) => {
            option.classList.toggle('active', i === index);
        });
        
        // Update model title
        const model = this.models[index];
        document.getElementById('modelTitle').textContent = model.title;
        
        // Update model view
        this.createModelView();
    }
    
    selectSize(value) {
        this.currentSize = value;
        
        // Update active size
        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.value === value);
        });
        
        // Update model view
        this.createModelView();
    }
    
    setupFeatures() {
        // Setup scroll animations for explore video
        ScrollTrigger.create({
            trigger: "#explore-video",
            start: "-10% bottom",
            onEnter: () => {
                const video = document.getElementById('explore-video');
                video.play().catch(e => {
                    console.log('Explore video autoplay prevented:', e);
                });
            },
            onLeaveBack: () => {
                document.getElementById('explore-video').pause();
            }
        });
    }
    
    setupHowItWorks() {
        // No additional setup needed for now
    }
    
    setupFooter() {
        const footerLinks = document.getElementById('footerLinks');
        
        this.footerLinks.forEach((link, index) => {
            const linkEl = document.createElement('a');
            linkEl.href = '#';
            linkEl.className = 'footer-link';
            linkEl.textContent = link;
            
            if (index !== this.footerLinks.length - 1) {
                const separator = document.createElement('span');
                separator.className = 'link-separator';
                separator.textContent = ' | ';
                footerLinks.appendChild(linkEl);
                footerLinks.appendChild(separator);
            } else {
                footerLinks.appendChild(linkEl);
            }
        });
    }
    
    setupAnimations() {
        // Register ScrollTrigger plugin
        gsap.registerPlugin(ScrollTrigger);
        
        // Animate hero elements
        gsap.to("#hero-title", {
            opacity: 1,
            duration: 1,
            delay: 0.5,
            ease: "power2.out"
        });
        
        gsap.to("#hero-cta", {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: 1,
            ease: "power2.out"
        });
        
        // Animate section titles on scroll
        const sectionTitles = [
            "#highlights-title",
            "#features-title"
        ];
        
        sectionTitles.forEach(title => {
            gsap.to(title, {
                opacity: 1,
                y: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: title,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            });
        });
        
        // Animate highlight links
        gsap.to(".highlight-link", {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.25,
            scrollTrigger: {
                trigger: "#highlights",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
        
        // Animate chip
        gsap.from("#chip", {
            opacity: 0,
            scale: 2,
            duration: 2,
            ease: "power2.inOut",
            scrollTrigger: {
                trigger: "#chip",
                start: "20% bottom",
                toggleActions: "play none none reverse"
            }
        });
        
        // Animate feature images
        gsap.to(".feature-image", {
            scale: 1,
            opacity: 1,
            ease: "power1",
            scrollTrigger: {
                trigger: ".feature-image",
                start: "top 90%",
                scrub: 5.5
            }
        });
        
        // Animate feature text
        gsap.to(".feature-text", {
            y: 0,
            opacity: 1,
            ease: "power2.inOut",
            duration: 1,
            scrollTrigger: {
                trigger: ".feature-text",
                start: "top 90%",
                toggleActions: "play none none reverse"
            }
        });
        
        // Animate how it works text
        gsap.to(".hiw-text", {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.inOut",
            scrollTrigger: {
                trigger: ".hiw-text",
                start: "top 90%",
                toggleActions: "play none none reverse"
            }
        });
        
        gsap.to(".hiw-text-right", {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.inOut",
            scrollTrigger: {
                trigger: ".hiw-text-right",
                start: "top 90%",
                toggleActions: "play none none reverse"
            }
        });
    }
    
    setupEventListeners() {
        // Navbar menu toggle
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (menuToggle && navMenu) {
            menuToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                    navMenu.style.display = 'none';
                }
            });
        }
        
        // Carousel play/pause button
        const playBtn = document.getElementById('carousel-play-btn');
        const playIcon = document.getElementById('carousel-play-icon');
        
        if (playBtn && playIcon) {
            playBtn.addEventListener('click', () => {
                this.isPlaying = !this.isPlaying;
                const videos = document.querySelectorAll('.carousel-slide video');
                
                if (this.isPlaying) {
                    playIcon.className = 'fas fa-pause';
                    videos[this.currentCarouselIndex].play();
                } else {
                    playIcon.className = 'fas fa-play';
                    videos.forEach(video => video.pause());
                }
            });
        }
        
        // Watch film/event buttons
        const watchButtons = document.querySelectorAll('.highlight-link');
        watchButtons.forEach((btn, index) => {
            btn.addEventListener('click', () => {
                this.openVideoModal(this.highlightSlides[index].video);
            });
        });
        
        // Video modal
        const modal = document.getElementById('video-modal');
        const closeModal = document.getElementById('modal-close');
        const modalVideo = document.getElementById('modal-video');
        
        if (modal && closeModal && modalVideo) {
            closeModal.addEventListener('click', () => {
                modal.style.display = 'none';
                modalVideo.pause();
                modalVideo.currentTime = 0;
            });
            
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.style.display = 'none';
                    modalVideo.pause();
                    modalVideo.currentTime = 0;
                }
            });
        }
        
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    if (navMenu) {
                        navMenu.style.display = 'none';
                    }
                }
            });
        });
        
        // Buy button alert
        document.querySelectorAll('.btn, .cta-button').forEach(btn => {
            if (btn.getAttribute('href') !== '#highlights') {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    alert('Redirecting to Apple Store...');
                });
            }
        });
    }
    
    openVideoModal(videoSrc) {
        const modal = document.getElementById('video-modal');
        const modalVideo = document.getElementById('modal-video');
        
        if (modal && modalVideo) {
            modalVideo.src = videoSrc;
            modal.style.display = 'flex';
            modalVideo.play();
        }
    }
    
    setupResponsiveVideo() {
        // Handle window resize for hero video
        window.addEventListener('resize', () => {
            this.updateHeroVideo();
        });
    }
}

// Initialize the website when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const website = new iPhoneWebsite();
    window.iPhoneWebsite = website; // For debugging
});