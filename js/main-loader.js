document.addEventListener('DOMContentLoaded', () => {
    // Load Everything Dynamically
    fetch('data/about.json').then(r => r.json()).then(data => {
        renderHero(data.heroVideo);
        renderAbout(data.aboutSections);
    });

    fetch('data/services.json').then(r => r.json()).then(data => renderServices(data));
    fetch('data/counters.json').then(r => r.json()).then(data => renderCounters(data));
    fetch('data/team.json').then(r => r.json()).then(data => renderTeam(data));
    fetch('data/testimonials.json').then(r => r.json()).then(data => renderTestimonials(data));
    fetch('data/clients.json').then(r => r.json()).then(data => renderClients(data));
    fetch('data/contact.json').then(r => r.json()).then(data => renderFooter(data));
});

function renderHero(videoSrc) {
    const hero = document.getElementById('hero');
    if (!hero) return;
    hero.innerHTML = `<video class="myvideo desktop-video" muted="" loop="" autoplay="" src="${videoSrc}" style="width: 100%; height: 100vh; object-fit: cover;"></video>`;
}

function renderAbout(sections) {
    const aboutContainer = document.querySelector('.about .container');
    if (!aboutContainer) return;
    
    const rowFull = aboutContainer.querySelector('.row.align-items-center');
    const rowHalf = aboutContainer.querySelector('.row:last-of-type');

    if (rowFull) {
        const fullSec = sections.find(s => s.layout === 'full');
        rowFull.innerHTML = `
            <div class="col-md-12">
                <div class="about-img"><img src="${fullSec.image}" class="img-fluid"></div>
                <div class="about-content">
                    <h2>${fullSec.title}</h2>
                    <p>${fullSec.text}</p>
                    <p>${fullSec.subtext || ''}</p>
                </div>
            </div>
        `;
    }

    if (rowHalf) {
        const leftSec = sections.find(s => s.layout === 'half-left');
        const rightSec = sections.find(s => s.layout === 'half-right');
        rowHalf.innerHTML = `
            <div class="col-md-6">
                <div class="about-img"><img src="${leftSec.image}" class="img-fluid"></div>
                <div class="about-content"><h2>${leftSec.title}</h2><p>${leftSec.text}</p></div>
            </div>
            <div class="col-md-6">
                <div class="about-img"><img src="${rightSec.image}" class="img-fluid"></div>
                <div class="about-content" style="margin-top: 0 !important; padding-top: 20px;">
                    <h2>${rightSec.title}</h2>
                    <p>${rightSec.text}</p>
                    <p>${rightSec.details || ''}</p>
                </div>
            </div>
        `;
    }
}

function renderCounters(data) {
    const container = document.querySelector('.counters .row');
    if (!container) return;
    container.innerHTML = data.map(c => `
        <div class="col-lg-3 col-6 text-center">
            <i class="${c.icon}"></i>
            <h2 data-toggle="counter-up">${c.count}</h2>
            <p>${c.label}</p>
        </div>
    `).join('');
}

function renderClients(data) {
    const container = document.querySelector('.clients-carousel');
    if (!container) return;
    container.innerHTML = data.map(img => `
        <img src="${img}" alt="Client Logo" style="width: 150px; height: auto; margin: 0 20px;">
    `).join('');
}

function renderServices(services) {
    const container = document.querySelector('.service .row');
    if (!container) return;
    
    container.innerHTML = services.map(service => `
        <div class="col-lg-4 col-md-6">
            <div class="service-item" style="height: 100%; background: #fff; border-radius: 15px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.05); transition: all 0.3s ease; margin-bottom: 30px;">
                <div class="service-icon">
                    <img class="img-fluid" src="${service.image}" style="width: 100%; height: 200px; object-fit: cover;">
                </div>
                <div class="service-detail" style="padding: 25px;">
                    <h4 style="margin-bottom: 15px;"><a href="${service.link}" style="color: #3317a4 !important; font-weight: 700;">${service.title}</a></h4>
                    <p style="font-size: 14px; line-height: 1.6; color: #666;">${service.description}</p>
                </div>
            </div>
        </div>
    `).join('');
}

function renderTeam(team) {
    const container = document.querySelector('.team .row');
    if (!container) return;
    container.innerHTML = team.map(member => `
        <div class="col-lg-3 col-md-6">
            <div class="team-item" style="margin-bottom: 30px; border-radius: 15px; overflow: hidden; box-shadow: 0 5px 15px rgba(0,0,0,0.05);">
                <div class="team-img" style="position: relative; overflow: hidden;">
                    <img src="${member.image}" class="img-fluid" style="width: 100%;">
                </div>
                <div class="team-text" style="padding: 20px; text-align: center; background: #fff;">
                    <h4 style="font-weight: 700; color: #3317a4;">${member.name}</h4>
                    <p style="margin: 0; color: #666; font-size: 14px;">${member.role}</p>
                </div>
            </div>
        </div>
    `).join('');
}

function renderTestimonials(testimonials) {
    const slider = document.querySelector('.testimonials-carousel');
    if (!slider) return;
    slider.innerHTML = testimonials.map(t => `
        <div class="testimonial-item" style="padding: 30px; background: #fff; border-radius: 15px; margin: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); flex: 0 0 350px;">
            <i class="ion-ios-quote" style="font-size: 40px; color: #3317a4; opacity: 0.2;"></i>
            <p style="font-style: italic; color: #555; margin-bottom: 20px;">${t.text}</p>
            <div class="testimonial-client" style="display: flex; align-items: center;">
                <img src="${t.image}" style="width: 60px; height: 60px; border-radius: 50%; margin-right: 15px; object-fit: cover;">
                <div class="client-text">
                    <h4 style="margin: 0; font-weight: 700; color: #3317a4; font-size: 16px;">${t.name}</h4>
                    <span style="font-size: 12px; color: #999;">${t.profession}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function renderFooter(data) {
    const contactSec = document.querySelector('.footer-contact');
    if (!contactSec) return;
    contactSec.innerHTML = `
        <h4>Contact Us</h4>
        <p class="text-white"> <strong>Head Office :</strong> </p>
        <p class="text-white"> ${data.address.headOffice}</p>
        <p class="text-white"> <strong>Branch Offices :</strong> </p>
        <p class="text-white"> ${data.address.branchOffice1}<br>${data.address.branchOffice2}</p>
        <p class="text-white"> <strong>Phone:&nbsp;</strong>
            ${data.phones.map(p => `<a href="tel:${p}">${p}</a>`).join(', ')}
        </p>
        <div class="social-links">
            <a href="${data.social.twitter}"><i class="ion-logo-twitter"></i></a>
            <a href="${data.social.facebook}"><i class="ion-logo-facebook"></i></a>
            <a href="${data.social.linkedin}"><i class="ion-logo-linkedin"></i></a>
            <a href="${data.social.instagram}"><i class="ion-logo-instagram"></i></a>
        </div>
    `;

    const copyright = document.querySelector('.copyright');
    if (copyright) copyright.innerHTML = data.copyright;
}
