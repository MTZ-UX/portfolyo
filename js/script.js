/* ============================================================
   Mehmet Tuğra Zambak — Kişisel Portfolyo
   Etkileşim dosyası
   ============================================================ */

// ---- Mobil menü ----
const menuBtn = document.querySelector('.mobile-menu-btn');
const nav = document.querySelector('.main-nav');

if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
        const acik = nav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(acik));
        menuBtn.setAttribute('aria-label', acik ? 'Menüyü kapat' : 'Menüyü aç');
        menuBtn.innerHTML = acik
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';
    });

    // Menüden bir sayfa seçilince menüyü kapat
    nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            menuBtn.setAttribute('aria-expanded', 'false');
            menuBtn.setAttribute('aria-label', 'Menüyü aç');
            menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        });
    });
}

// ---- Sayfa kaydırılınca menüye gölge ----
const header = document.querySelector('.site-header');

function kaydirmaKontrolu() {
    if (header) {
        header.classList.toggle('scrolled', window.scrollY > 8);
    }
}

window.addEventListener('scroll', kaydirmaKontrolu, { passive: true });
kaydirmaKontrolu();

// ---- Bölümleri yumuşak biçimde görünür kıl ----
const gozlemci = new IntersectionObserver(
    (kayitlar) => {
        kayitlar.forEach((kayit) => {
            if (kayit.isIntersecting) {
                kayit.target.classList.add('visible');
                gozlemci.unobserve(kayit.target);
            }
        });
    },
    { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => gozlemci.observe(el));

// ---- Yetenek çubuklarını doldur ----
document.querySelectorAll('.bar-fill').forEach((cubuk) => {
    const duzey = Number(cubuk.dataset.level);
    if (duzey > 0) {
        requestAnimationFrame(() => {
            cubuk.style.width = duzey + '%';
        });
    }
});

// ---- Alt bilgideki yılı güncel tut ----
const yil = document.getElementById('year');
if (yil) {
    yil.textContent = new Date().getFullYear();
}

// ---- İletişim formu ----
const form = document.getElementById('contact-form');

if (form) {
    const durum = document.getElementById('form-status');

    form.addEventListener('submit', (olay) => {
        olay.preventDefault();

        const adSoyad = form.elements['name'].value.trim();
        const eposta = form.elements['email'].value.trim();
        const konu = form.elements['subject'].value.trim();
        const mesaj = form.elements['message'].value.trim();

        const hatalar = [];
        if (adSoyad.length < 2) {
            hatalar.push('Lütfen adınızı ve soyadınızı yazın.');
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta)) {
            hatalar.push('Geçerli bir e-posta adresi girin.');
        }
        if (mesaj.length < 10) {
            hatalar.push('Mesajınız en az 10 karakter uzunluğunda olsun.');
        }

        if (hatalar.length > 0) {
            durum.className = 'form-status err';
            durum.innerHTML = hatalar
                .map((h) => '<i class="fa-solid fa-circle-exclamation"></i> ' + h)
                .join('<br>');
            return;
        }

        // Doğrulama geçti: mesajı e-posta uygulamasına aktar
        const alici = '20251011571@std.nisantasi.edu.tr';
        const icerik =
            'Ad Soyad: ' + adSoyad + '\nE-posta: ' + eposta + '\n\n' + mesaj;
        const mailLinki =
            'mailto:' + alici +
            '?subject=' + encodeURIComponent(konu || 'Portfolyo sitesinden mesaj') +
            '&body=' + encodeURIComponent(icerik);

        window.location.href = mailLinki;

        durum.className = 'form-status ok';
        durum.innerHTML =
            '<i class="fa-solid fa-circle-check"></i> E-posta uygulamanız açıldı ve mesajınız hazır. ' +
            'Uygulamadan göndermeyi unutmayın. Açılmadıysa bana doğrudan e-posta yazabilirsiniz.';
        form.reset();
    });
}
