// ทดสอบการทำงานของ JavaScript
console.log("Portfolio Website Loaded!");

document.addEventListener('DOMContentLoaded', () => {
    // 1. สลับหน้า About (Read More / Show Less)
    const readMoreBtn = document.getElementById('read-more-btn');
    const readLessBtn = document.getElementById('read-less-btn');
    const aboutPreview = document.getElementById('about-preview');
    const aboutFull = document.getElementById('about-full');

    if (readMoreBtn && aboutPreview && aboutFull) {
        readMoreBtn.addEventListener('click', () => {
            aboutPreview.classList.add('hidden');
            aboutFull.classList.remove('hidden');
        });
    }

    if (readLessBtn && aboutPreview && aboutFull) {
        readLessBtn.addEventListener('click', () => {
            aboutFull.classList.add('hidden');
            aboutPreview.classList.remove('hidden');
        });
    }

    // 2. กรองหมวดหมู่ Project (All, 3D Environment, 3D Model, Game, Character)
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const projectCards = Array.from(document.querySelectorAll('.project-card-light'));
    const emptyState = document.getElementById('projects-empty');

    const applyFilter = (filterValue) => {
        let visibleCount = 0;

        filterButtons.forEach((btn) => {
            const isActive = btn.dataset.filter === filterValue;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-selected', String(isActive));
        });

        projectCards.forEach((card) => {
            const categories = (card.dataset.category || '')
                .toLowerCase()
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean);

            const isMatch = filterValue === 'all' || categories.includes(filterValue);
            card.classList.toggle('is-hidden', !isMatch);
            if (isMatch) visibleCount += 1;
        });

        if (emptyState) {
            emptyState.classList.toggle('hidden', visibleCount > 0);
        }
    };

    filterButtons.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
            applyFilter(btn.dataset.filter || 'all');
        });

        btn.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                const nextIdx = e.key === 'ArrowRight'
                    ? (idx + 1) % filterButtons.length
                    : (idx - 1 + filterButtons.length) % filterButtons.length;
                filterButtons[nextIdx].focus();
                applyFilter(filterButtons[nextIdx].dataset.filter || 'all');
            }
        });
    });

    // 3. เปิด/ปิด Modal รายละเอียดเมื่อกด View Details
    const modal = document.getElementById('project-modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalClose = document.getElementById('modal-close');
    const modalBackdrop = document.getElementById('modal-backdrop');

    const openModal = (card) => {
        if (!modal || !card) return;
        if (modalImg) {
            modalImg.src = card.dataset.img || '';
            modalImg.alt = card.dataset.title || '';
        }
        if (modalTitle) modalTitle.textContent = card.dataset.title || '';
        if (modalDesc) modalDesc.textContent = card.dataset.desc || '';
        modal.classList.remove('hidden');
        modal.setAttribute('aria-hidden', 'false');
    };

    const closeModal = () => {
        if (!modal) return;
        modal.classList.add('hidden');
        modal.setAttribute('aria-hidden', 'true');
    };

    document.querySelectorAll('.btn-details').forEach((btn) => {
        btn.addEventListener('click', () => {
            openModal(btn.closest('.project-card-light'));
        });
    });

    modalClose?.addEventListener('click', closeModal);
    modalBackdrop?.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    // 4. เมนูมือถือ + การเลื่อนไปยัง Section (รองรับทั้ง <a> และปุ่ม Contact Me)
    const navbar = document.querySelector('.navbar');
    const menuIcon = document.getElementById('menu-icon');

    const closeMobileMenu = () => {
        navbar?.classList.remove('active');
        if (menuIcon) {
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        }
    };

    if (menuIcon && navbar) {
        menuIcon.addEventListener('click', () => {
            navbar.classList.toggle('active');
            menuIcon.classList.toggle('fa-xmark');
            menuIcon.classList.toggle('fa-bars');
        });
    }

    const resolveTarget = (selector) => {
        if (!selector || selector === '#') return null;
        const direct = document.querySelector(selector);
        if (direct) return direct;
        if (selector === '#project') return document.getElementById('projects');
        if (selector === '#projects') return document.getElementById('project');
        return null;
    };

    document.querySelectorAll('.header a[href^="#"], .footer a[href^="#"], .gradient-btn').forEach((el) => {
        el.addEventListener('click', (e) => {
            const rawTarget = el.getAttribute('href') || el.dataset.target || '#contact';
            if (rawTarget === '#') return;

            const target = resolveTarget(rawTarget);
            if (!target) return;

            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            closeMobileMenu();
            el.blur();
        });
    });
});