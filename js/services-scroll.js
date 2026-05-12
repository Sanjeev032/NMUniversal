document.addEventListener('DOMContentLoaded', () => {
    fetch('data/services.json')
        .then(response => response.json())
        .then(services => {
            const container = document.querySelector('.service .row');
            if (!container) return;

            // Prepare container for horizontal layout
            container.classList.remove('row');
            container.classList.add('services-horizontal-track');
            
            // Add custom styles for the horizontal track
            const styles = `
                .service .container {
                    overflow: visible; /* Changed from hidden to show buttons peaking out */
                    position: relative;
                }
                .row-wrapper {
                    overflow: hidden; /* Constrain the track here */
                    padding: 0 10px;
                }
                .services-horizontal-track {
                    display: flex;
                    flex-wrap: nowrap;
                    padding: 40px 0;
                    transition: transform 0.2s linear; /* Faster, linear transition for high-speed scroll */
                }
                .service-horizontal-item {
                    flex: 0 0 350px;
                    margin-right: 30px;
                    will-change: transform;
                }
                .btn-scroll:hover {
                    background: #ff5e14 !important;
                    transform: translateY(-50%) scale(1.1) !important;
                }
                @media (max-width: 992px) {
                    .btn-scroll {
                        width: 40px !important;
                        height: 40px !important;
                    }
                    .btn-scroll i {
                        font-size: 18px !important;
                    }
                }
                @media (max-width: 768px) {
                    .btn-scroll {
                        display: none !important;
                    }
                    .row-wrapper {
                        overflow-x: auto;
                        -webkit-overflow-scrolling: touch;
                    }
                    .services-horizontal-track {
                        width: auto;
                        transition: none;
                    }
                }
            `;
            const styleSheet = document.createElement("style");
            styleSheet.innerText = styles;
            document.head.appendChild(styleSheet);

            container.innerHTML = services.map(service => `
                <div class="service-horizontal-item">
                    <div class="service-item" style="height: 100%; background: #fff; border-radius: 15px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.05); transition: all 0.3s ease;">
                        <div class="service-icon">
                            <img class="img-fluid" src="${service.image}" style="width: 100%; height: 180px; object-fit: cover;">
                        </div>
                        <div class="service-detail" style="padding: 25px;">
                            <h4 style="margin-bottom: 15px;"><a href="${service.link}" style="color: #3317a4 !important; font-weight: 700;">${service.title}</a></h4>
                            <p style="font-size: 14px; line-height: 1.6; color: #666;">${service.description}</p>
                        </div>
                    </div>
                </div>
            `).join('');

            // Carousel Logic
            let currentIndex = 0;
            const itemWidth = 380; // 350px width + 30px margin
            const totalItems = services.length;
            const visibleItems = Math.floor(window.innerWidth / itemWidth);
            const maxIndex = totalItems - visibleItems;

            function updateScroll() {
                if (currentIndex > maxIndex) currentIndex = 0;
                if (currentIndex < 0) currentIndex = maxIndex;
                const offset = -currentIndex * itemWidth;
                container.style.transform = `translateX(${offset}px)`;
            }

            // Auto-scroll logic (0.2s delay)
            let autoScrollInterval = setInterval(() => {
                currentIndex++;
                updateScroll();
            }, 400); // 0.2s delay + 0.2s transition = 0.4s total interval for smoothness

            // Reset interval on manual interaction
            function resetInterval() {
                clearInterval(autoScrollInterval);
                autoScrollInterval = setInterval(() => {
                    currentIndex++;
                    updateScroll();
                }, 400);
            }

            // Navigation buttons
            document.getElementById('nextService').addEventListener('click', () => {
                currentIndex++;
                updateScroll();
                resetInterval();
            });

            document.getElementById('prevService').addEventListener('click', () => {
                currentIndex--;
                updateScroll();
                resetInterval();
            });

            // Interactive hover transitions
            document.querySelectorAll('.service-horizontal-item').forEach(item => {
                const inner = item.querySelector('.service-item');
                item.addEventListener('mouseenter', () => {
                    inner.style.transform = 'translateY(-15px) scale(1.02)';
                    inner.style.boxShadow = '0 25px 50px rgba(51, 23, 164, 0.15)';
                    clearInterval(autoScrollInterval); // Pause on hover
                });
                item.addEventListener('mouseleave', () => {
                    inner.style.transform = 'translateY(0) scale(1)';
                    inner.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
                    resetInterval(); // Resume on leave
                });
            });
        });
});
