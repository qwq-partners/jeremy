// ===== 네비게이션 =====
const navbar = document.querySelector('.navbar');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

// 스크롤 시 네비게이션 스타일 변경
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// 모바일 메뉴 토글
if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });
}

// 네비게이션 링크 클릭 시 모바일 메뉴 닫기
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});

// ===== 스크롤 시 활성 메뉴 업데이트 =====
const sections = document.querySelectorAll('.section, .hero');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ===== 스크롤 애니메이션 =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// 애니메이션 대상 요소 관찰
document.querySelectorAll('.about-card, .hobby-card, .gallery-item, .blog-post, .guestbook-entry').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// ===== 갤러리 필터 =====
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // 활성 버튼 업데이트
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        galleryItems.forEach(item => {
            if (filter === 'all' || item.dataset.category === filter) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// ===== 방명록 기능 =====
function initGuestbook() {
    const form = document.getElementById('guestbook-form');
    if (!form) return;

    const entriesContainer = document.getElementById('guestbook-entries');

    // 로컬 스토리지에서 방명록 불러오기
    let entries = JSON.parse(localStorage.getItem('guestbook') || '[]');
    renderEntries();

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('guest-name').value.trim();
        const message = document.getElementById('guest-message').value.trim();

        if (!name || !message) return;

        const entry = {
            name,
            message,
            date: new Date().toLocaleDateString('ko-KR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            })
        };

        entries.unshift(entry);
        localStorage.setItem('guestbook', JSON.stringify(entries));
        renderEntries();
        form.reset();
    });

    function renderEntries() {
        if (!entriesContainer) return;
        entriesContainer.innerHTML = entries.map(entry => `
            <div class="guestbook-entry fade-in visible">
                <div class="entry-header">
                    <span class="entry-name">${escapeHtml(entry.name)}</span>
                    <span class="entry-date">${escapeHtml(entry.date)}</span>
                </div>
                <p>${escapeHtml(entry.message)}</p>
            </div>
        `).join('');
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// DOM 로드 완료 시 방명록 초기화
document.addEventListener('DOMContentLoaded', initGuestbook);

// ===== 취미 카드 색상 적용 =====
document.querySelectorAll('.hobby-card').forEach(card => {
    const color = card.dataset.color;
    if (color) {
        card.style.setProperty('--card-accent', color);
    }
});

// ===== 타이핑 효과 (히어로 섹션) =====
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// 페이지 로드 시 타이핑 효과
window.addEventListener('load', () => {
    const tagline = document.querySelector('.title-tagline');
    if (tagline) {
        const originalText = tagline.textContent;
        typeWriter(tagline, originalText, 80);
    }
});
