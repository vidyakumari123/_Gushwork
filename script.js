/**
 * MANGALAM HDPE PIPES - JavaScript Interactions
 */

document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. Sticky Header Logic
       ========================================= */
    const stickyHeader = document.getElementById('sticky-header');
    const heroSection = document.querySelector('.hero');
    
    // The sticky header should appear once we scroll past the hero section
    window.addEventListener('scroll', () => {
        const heroBottom = heroSection.getBoundingClientRect().bottom;
        // If the bottom of the hero section is above the viewport (scrolled past it)
        if (heroBottom < 0) {
            stickyHeader.classList.add('visible');
        } else {
            stickyHeader.classList.remove('visible');
        }
    });

    /* =========================================
       2. FAQ Accordion Logic
       ========================================= */
    const faqItems = document.querySelectorAll('.faq-item');
    
    // Set initial state - Close all FAQs first
    faqItems.forEach((item, index) => {
        if(index !== 0) { // Keep the first one open
            item.classList.remove('open');
            const answer = item.querySelector('.faq-answer');
            if(answer) answer.style.maxHeight = null;
        }
    });
    
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        questionBtn.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            
            // Close all
            faqItems.forEach(faq => {
                faq.classList.remove('open');
                const faqAnswer = faq.querySelector('.faq-answer');
                if(faqAnswer) faqAnswer.style.maxHeight = null;
            });
            
            // Toggle current
            if (!isOpen) {
                item.classList.add('open');
                if(answer) answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    /* =========================================
       3. Manufacturing Process Slider Logic
       ========================================= */
    const processStepsData = [
        {
            title: "1. Quality Raw Material Selection",
            desc: "We begin by sourcing only the highest grade PE 100 polymer resin from certified global petrochemical suppliers ensuring base structural integrity."
        },
        {
            title: "2. Material Testing & Approval",
            desc: "Every batch of raw material undergoes rigorous laboratory testing for density, melt flow index, and oxidation induction time before clearing for production."
        },
        {
            title: "3. Precision Extrusion",
            desc: "The approved resin is melted and continuously extruded through state-of-the-art German dies to form the initial pipe structure."
        },
        {
            title: "4. Vacuum Calibration",
            desc: "The hot pipe enters a vacuum calibration tank where it is precisely sized and instantly cooled to maintain exact wall thickness and outer diameter."
        },
        {
            title: "5. Multi-stage Cooling",
            desc: "The pipe passes through multiple chilled water baths to ensure gradual, stress-free freezing of the polymer chains."
        },
        {
            title: "6. Online Marking",
            desc: "Automated planetary saws print batch numbers, certifications, and length markers permanently onto the pipe exterior."
        },
        {
            title: "7. Automated Coiling",
            desc: "For smaller diameters, the finished pipe is smoothly wound into transportable coils of 50m to 500m lengths."
        },
        {
            title: "8. Final Quality Assurance",
            desc: "Finished products undergo hydrostatic pressure testing and dimensional verification before being dispatched to the client."
        }
    ];

    let currentProcessStepIndex = 0;
    const processContentEl = document.getElementById('processContent');
    const processProgressEl = document.getElementById('processProgress');
    const currentStepIndicatorEl = document.getElementById('currentProcessStep');
    const prevProcessBtn = document.getElementById('prevProcessBtn');
    const nextProcessBtn = document.getElementById('nextProcessBtn');

    function renderProcessStep(index) {
        const step = processStepsData[index];
        processContentEl.innerHTML = `
            <div class="process-slide active">
                <h3>${step.title}</h3>
                <p>${step.desc}</p>
            </div>
        `;
        
        // Update fractional indicator (e.g., "Step 2 of 8")
        currentStepIndicatorEl.textContent = index + 1;
        
        // Update Progress Bar Width (1/8 = 12.5%, 2/8 = 25%...)
        const progressPercentage = ((index + 1) / processStepsData.length) * 100;
        processProgressEl.style.width = `${progressPercentage}%`;
        
        // Disable nav buttons at edges
        prevProcessBtn.style.opacity = index === 0 ? '0.3' : '1';
        prevProcessBtn.style.cursor = index === 0 ? 'not-allowed' : 'pointer';
        
        nextProcessBtn.style.opacity = index === processStepsData.length - 1 ? '0.3' : '1';
        nextProcessBtn.style.cursor = index === processStepsData.length - 1 ? 'not-allowed' : 'pointer';
    }

    prevProcessBtn.addEventListener('click', () => {
        if (currentProcessStepIndex > 0) {
            currentProcessStepIndex--;
            renderProcessStep(currentProcessStepIndex);
        }
    });

    nextProcessBtn.addEventListener('click', () => {
        if (currentProcessStepIndex < processStepsData.length - 1) {
            currentProcessStepIndex++;
            renderProcessStep(currentProcessStepIndex);
        }
    });

    // Initialize first step
    renderProcessStep(0);


    /* =========================================
       4. Product Gallery Carousel & Zoom Logic
       ========================================= */
       
    // Thumbnails state
    const thumbs = document.querySelectorAll('.thumb');
    const mainCarouselImage = document.getElementById('mainCarouselImage');
    const zoomImageElement = document.querySelector('.zoom-image');
    const fullscreenImageSrc = document.getElementById('fullscreenImageSrc');
    
    let currentImageIndex = 0;
    
    // Refactored array: Now using explicit data attributes embedded in HTML to avoid regex edge cases 
    // with different placeholder/image providers ensuring robust URLs.
    const gallerySources = Array.from(thumbs).map(thumb => {
        return {
            highres: thumb.getAttribute('data-highres'),
            superres: thumb.getAttribute('data-superres')
        };
    });

    if (thumbs.length > 0 && mainCarouselImage) {
        
        function updateMainImage(index) {
            currentImageIndex = index;
            const sources = gallerySources[index];
            
            if(sources && sources.highres) {
                // Remove active class from old main image to trigger CSS fade (optional)
                mainCarouselImage.style.opacity = '0';
                
                setTimeout(() => {
                    mainCarouselImage.src = sources.highres;
                    if(zoomImageElement) zoomImageElement.src = sources.superres;
                    mainCarouselImage.style.opacity = '1';
                }, 150); // slight delay for visual smoothness
            }
            
            thumbs.forEach(t => t.classList.remove('active'));
            thumbs[index].classList.add('active');
        }

        // Thumbnail Clicks
        thumbs.forEach((thumb, index) => {
            thumb.addEventListener('click', () => {
                updateMainImage(index);
            });
        });

        // Hero arrows
        const prevHeroBtn = document.getElementById('prevHeroImage');
        const nextHeroBtn = document.getElementById('nextHeroImage');
        
        if (prevHeroBtn) {
            prevHeroBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                let newIndex = currentImageIndex - 1;
                if (newIndex < 0) newIndex = gallerySources.length - 1;
                updateMainImage(newIndex);
            });
        }

        if (nextHeroBtn) {
            nextHeroBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                let newIndex = currentImageIndex + 1;
                if (newIndex >= gallerySources.length) newIndex = 0;
                updateMainImage(newIndex);
            });
        }
    } // <-- Added missing closing bracket for the if(thumbs.length > 0) block


    // Native Mouse Tracking Zoom logic on the main image container
    const mainImageContainer = document.getElementById('mainImageContainer');
    
    if (mainImageContainer && zoomImageElement) {
        mainImageContainer.addEventListener('mousemove', (e) => {
            const { left, top, width, height } = mainImageContainer.getBoundingClientRect();
            
            // Coordinates of mouse relative to the container
            const x = e.clientX - left; 
            const y = e.clientY - top;  
            
            // Validate boundaries so hover isn't calculated outside the box on rapid moves
            if (x < 0 || x > width || y < 0 || y > height) return;
            
            // Calculate percentages linearly mapping the mouse position to the transform origin
            let xPercent = (x / width) * 100;
            let yPercent = (y / height) * 100;

            // Map the origin to the mouse coordinate natively
            zoomImageElement.style.transformOrigin = `${xPercent}% ${yPercent}%`;
        });
    }


    /* =========================================
       5. Modals (Catalogue Request & Image Fullscreen)
       ========================================= */
       
    const formModal = document.getElementById('formModal');
    const imageModal = document.getElementById('imageModal');
    
    // Modal utility
    function openModal(modalEl) {
        modalEl.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
    
    function closeModal(modalEl) {
        modalEl.classList.remove('active');
        document.body.style.overflow = ''; 
    }

    // Connect trigger buttons for Form
    const quoteTriggers = [
        document.querySelector('.nav-right .btn-navy'), // Contact us
        document.getElementById('stickyQuoteBtn'),      // Sticky quote
        document.getElementById('requestQuoteBtn'),     // Hero quote
        document.getElementById('downloadSpecsBtn')     // Specs download
    ];

    quoteTriggers.forEach(btn => {
        if(btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                openModal(formModal);
            });
        }
    });

    // Connect trigger for Fullscreen Image
    const expandBtn = document.getElementById('expandImageBtn');
    if (expandBtn && gallerySources.length > 0) {
        expandBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if(fullscreenImageSrc && gallerySources[currentImageIndex]) {
                fullscreenImageSrc.src = gallerySources[currentImageIndex].superres;
                openModal(imageModal);
            }
        });
    }

    // Close logic
    document.querySelectorAll('.modal-close-btn, .fullscreen-close').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const parentModal = this.closest('.modal-overlay');
            if (parentModal) closeModal(parentModal);
        });
    });

    // Close if clicking outside the card/image
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) closeModal(this);
        });
    });

    // Handle form submission purely for UX
    document.getElementById('leadForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = e.target.querySelector('button');
        const originalText = btn.textContent;
        
        btn.textContent = 'Sending...';
        btn.style.opacity = '0.7';
        
        setTimeout(() => {
            btn.textContent = 'Success! We will contact you.';
            btn.style.background = '#059669'; // Emerald success
            btn.style.opacity = '1';
            
            setTimeout(() => {
                closeModal(formModal);
                
                // Reset form
                e.target.reset();
                btn.textContent = originalText;
                btn.style.background = '';
            }, 1500);
        }, 1000);
    });

});
