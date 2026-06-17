document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle (Dark Mode by Default)
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const moonIcon = document.querySelector('.icon-moon');
    const sunIcon = document.querySelector('.icon-sun');
    
    // Function to apply light or dark mode icons and classes
    const applyTheme = (theme) => {
        if (theme === 'light') {
            body.classList.add('light-mode');
            if (moonIcon) moonIcon.style.display = 'none';
            if (sunIcon) sunIcon.style.display = 'block';
        } else {
            body.classList.remove('light-mode');
            if (moonIcon) moonIcon.style.display = 'block';
            if (sunIcon) sunIcon.style.display = 'none';
        }
    };
    
    // Check local storage or system preferences (default is dark)
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);
    
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isLight = body.classList.contains('light-mode');
            const newTheme = isLight ? 'dark' : 'light';
            localStorage.setItem('theme', newTheme);
            applyTheme(newTheme);
        });
    }

    // 2. Dynamic vCard Generation and Download
    const saveContactBtn = document.getElementById('save-contact-btn');
    
    if (saveContactBtn) {
        saveContactBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Define contact data
            const contact = {
                firstName: 'Ely',
                lastName: 'Rosales',
                organization: 'AJ&D Contracting LLC',
                title: 'Contractor',
                phone: '+16052018663',
                email: 'ajdcontractingsd@gmail.com',
                url: 'http://www.ajdcontracting.com'
            };
            
            // Build the vCard structure (vCard 3.0 is standard for modern devices)
            const vCardData = [
                'BEGIN:VCARD',
                'VERSION:3.0',
                `N:${contact.lastName};${contact.firstName};;;`,
                `FN:${contact.firstName} ${contact.lastName}`,
                `ORG:${contact.organization}`,
                `TITLE:${contact.title}`,
                `TEL;TYPE=CELL,VOICE:${contact.phone}`,
                `EMAIL;TYPE=PREF,INTERNET:${contact.email}`,
                `URL:${contact.url}`,
                'REV:' + new Date().toISOString(),
                'END:VCARD'
            ].join('\r\n');
            
            // Create Blob with proper MIME type
            const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8' });
            
            // Create a temporary link element to trigger download
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            
            link.href = url;
            link.download = `${contact.firstName}_${contact.lastName}.vcf`;
            
            // Append link, click it, and clean up
            document.body.appendChild(link);
            link.click();
            
            // Small delay to ensure download starts before removing elements
            setTimeout(() => {
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
            }, 100);
        });
    }

    // 3. Interactive 3D Card Tilt Effect (Only for hover-capable devices, reduced movement)
    const card = document.querySelector('.card');
    const isHoverable = window.matchMedia('(hover: hover)').matches;
    
    if (card && isHoverable) {
        card.addEventListener('mousemove', (e) => {
            const cardRect = card.getBoundingClientRect();
            
            // Calculate mouse position relative to the card center
            const cardWidth = cardRect.width;
            const cardHeight = cardRect.height;
            const mouseX = e.clientX - cardRect.left - cardWidth / 2;
            const mouseY = e.clientY - cardRect.top - cardHeight / 2;
            
            // Calculate rotation values (reduced to max ~3.5 degrees to prevent dizziness)
            const rotateX = -(mouseY / (cardHeight / 2)) * 3.5;
            const rotateY = (mouseX / (cardWidth / 2)) * 3.5;
            
            // Apply 3D rotation with smooth transformation
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            
            // Dynamic shadow shift matching the light direction
            const isLightMode = body.classList.contains('light-mode');
            const shadowOpacity = isLightMode ? 0.08 : 0.45;
            const shadowX = -(rotateY * 1.5);
            const shadowY = -(rotateX * 1.5) + 15;
            
            card.style.boxShadow = `${shadowX}px ${shadowY}px 45px rgba(0, 0, 0, ${shadowOpacity}), 0 5px 15px rgba(0, 0, 0, ${isLightMode ? 0.04 : 0.25})`;
        });
        
        // Reset card styling when mouse leaves
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0)';
            card.style.boxShadow = ''; // falls back to the CSS definition
            card.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.25, 1), box-shadow 0.6s cubic-bezier(0.25, 1, 0.25, 1)';
        });
        
        // Smoother lag during mouse movement for comfort
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.2s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.2s cubic-bezier(0.25, 0.8, 0.25, 1)';
        });
    }
});
