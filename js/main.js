/* ==========================================================================
   ARPIT SINGH RAJPUT - MAIN JAVASCRIPT & INTERACTIVE LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
	initParticleCanvas();
	initTypewriter();
	initHeroCodeTabs();
	initScrollReveal();
	initSkillProgressBars();
	initSkillTabs();
	initProjectFilters();
	initProjectModal();
	initNavbar();
	initScrollIndicators();
	initSpotlightCards();
	initCopyEmail();
	initThemeSwitcher();
	initCommandPalette();
	initContactForm();
	initCounterAnimation();
});

/* ==========================================================================
   Toast Notification Helper
   ========================================================================== */

function showToast(message) {
	const container = document.getElementById('toastContainer');
	if (!container) return;

	const toast = document.createElement('div');
	toast.className = 'toast';
	toast.innerHTML = `<span class="pulse-dot mini"></span><span>${message}</span>`;
	container.appendChild(toast);

	setTimeout(() => {
		toast.classList.add('toast-out');
		setTimeout(() => toast.remove(), 260);
	}, 2600);
}

/* ==========================================================================
   1. Interactive Particle Constellation Canvas (Viewport & Visibility Aware)
   ========================================================================== */

function initParticleCanvas() {
	const canvas = document.getElementById('canvas');
	const heroSection = document.getElementById('home');
	if (!canvas || !heroSection) return;

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	const ctx = canvas.getContext('2d');
	let width = 0;
	let height = 0;
	let particlesArray = [];
	let animationId = null;
	let isVisible = true;

	const mouse = {
		x: null,
		y: null,
		radius: 145
	};

	function getThemeColors() {
		const styles = getComputedStyle(document.documentElement);
		return {
			particle: styles.getPropertyValue('--particle-color').trim() || 'rgba(139, 92, 246, 0.6)',
			lineRgb: styles.getPropertyValue('--particle-line').trim() || '56, 189, 248'
		};
	}

	function resizeCanvas() {
		const rect = heroSection.getBoundingClientRect();
		width = canvas.width = Math.max(rect.width, window.innerWidth);
		height = canvas.height = Math.max(rect.height, window.innerHeight);
		createParticles();
	}

	class Particle {
		constructor(x, y, dx, dy, size) {
			this.x = x;
			this.y = y;
			this.dx = dx;
			this.dy = dy;
			this.size = size;
		}

		draw(fillStyle) {
			ctx.beginPath();
			ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
			ctx.fillStyle = fillStyle;
			ctx.fill();
		}

		update(fillStyle) {
			if (this.x > width || this.x < 0) this.dx = -this.dx;
			if (this.y > height || this.y < 0) this.dy = -this.dy;

			this.x += this.dx;
			this.y += this.dy;

			if (mouse.x !== null && mouse.y !== null) {
				const dx = mouse.x - this.x;
				const dy = mouse.y - this.y;
				const distance = Math.sqrt(dx * dx + dy * dy);

				if (distance > 0.001 && distance < mouse.radius) {
					const forceDirectionX = dx / distance;
					const forceDirectionY = dy / distance;
					const force = (mouse.radius - distance) / mouse.radius;
					this.x -= forceDirectionX * force * 2.8;
					this.y -= forceDirectionY * force * 2.8;
				}
			}

			this.draw(fillStyle);
		}
	}

	function createParticles() {
		particlesArray = [];
		const count = Math.min(Math.max(Math.floor(width / 18), 28), 75);
		for (let i = 0; i < count; i++) {
			const size = Math.random() * 2 + 1;
			const x = Math.random() * width;
			const y = Math.random() * height;
			const dx = (Math.random() - 0.5) * 1.1;
			const dy = (Math.random() - 0.5) * 1.1;
			particlesArray.push(new Particle(x, y, dx, dy, size));
		}
	}

	function connectParticles(lineRgb) {
		const maxDistance = 120;
		for (let a = 0; a < particlesArray.length; a++) {
			for (let b = a + 1; b < particlesArray.length; b++) {
				const dx = particlesArray[a].x - particlesArray[b].x;
				const dy = particlesArray[a].y - particlesArray[b].y;
				const distance = Math.sqrt(dx * dx + dy * dy);

				if (distance < maxDistance) {
					const opacity = (1 - distance / maxDistance) * 0.24;
					ctx.strokeStyle = `rgba(${lineRgb}, ${opacity})`;
					ctx.lineWidth = 1;
					ctx.beginPath();
					ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
					ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
					ctx.stroke();
				}
			}
		}
	}

	function animate() {
		if (!isVisible || document.hidden) {
			animationId = null;
			return;
		}
		animationId = requestAnimationFrame(animate);
		ctx.clearRect(0, 0, width, height);

		const colors = getThemeColors();
		for (let i = 0; i < particlesArray.length; i++) {
			particlesArray[i].update(colors.particle);
		}
		connectParticles(colors.lineRgb);
	}

	function startAnimation() {
		if (!animationId && isVisible && !document.hidden) {
			animate();
		}
	}

	let resizeTimer = null;
	window.addEventListener('resize', () => {
		clearTimeout(resizeTimer);
		resizeTimer = setTimeout(resizeCanvas, 150);
	});

	window.addEventListener('mousemove', (e) => {
		const rect = canvas.getBoundingClientRect();
		if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
			mouse.x = e.clientX - rect.left;
			mouse.y = e.clientY - rect.top;
		} else {
			mouse.x = null;
			mouse.y = null;
		}
	});

	window.addEventListener('mouseleave', () => {
		mouse.x = null;
		mouse.y = null;
	});

	const observer = new IntersectionObserver((entries) => {
		isVisible = entries[0].isIntersecting;
		if (isVisible) startAnimation();
	}, { threshold: 0.05 });

	observer.observe(heroSection);

	document.addEventListener('visibilitychange', () => {
		if (!document.hidden) startAnimation();
	});

	resizeCanvas();
	startAnimation();
}

/* ==========================================================================
   2. Typewriter Effect
   ========================================================================== */

function initTypewriter() {
	const typewriterElement = document.getElementById('typewriter');
	if (!typewriterElement) return;

	const roles = [
		'MERN & Enterprise Web Apps',
		'AI Features (LLMs & RAG)',
		'Mobile Apps (Ionic & React Native)',
		'RESTful APIs & Microservices',
		'Automated Data Pipelines'
	];

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		typewriterElement.textContent = roles[0];
		return;
	}

	let roleIndex = 0;
	let charIndex = 0;
	let isDeleting = false;
	let typingSpeed = 95;

	function type() {
		const currentRole = roles[roleIndex];

		if (isDeleting) {
			typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
			charIndex--;
			typingSpeed = 38;
		} else {
			typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
			charIndex++;
			typingSpeed = 90;
		}

		if (!isDeleting && charIndex === currentRole.length) {
			typingSpeed = 2000;
			isDeleting = true;
		} else if (isDeleting && charIndex === 0) {
			isDeleting = false;
			roleIndex = (roleIndex + 1) % roles.length;
			typingSpeed = 450;
		}

		setTimeout(type, typingSpeed);
	}

	type();
}

/* ==========================================================================
   3. Hero Interactive Code Window Tabs
   ========================================================================== */

function initHeroCodeTabs() {
	const tabs = document.querySelectorAll('.code-tab');
	const panels = document.querySelectorAll('.code-panel');
	if (!tabs.length) return;

	tabs.forEach((tab) => {
		tab.addEventListener('click', () => {
			const target = tab.getAttribute('data-code-tab');

			tabs.forEach((t) => {
				const active = t === tab;
				t.classList.toggle('active', active);
				t.setAttribute('aria-selected', String(active));
			});

			panels.forEach((panel) => {
				const isMatch = panel.getAttribute('data-code-panel') === target;
				panel.classList.toggle('active', isMatch);
				panel.hidden = !isMatch;
			});
		});
	});
}

/* ==========================================================================
   4. Scroll Reveal Animations (Intersection Observer)
   ========================================================================== */

function initScrollReveal() {
	const reveals = document.querySelectorAll('.reveal:not(.active)');
	if (!reveals.length) return;

	const observer = new IntersectionObserver((entries, obs) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add('active');
				obs.unobserve(entry.target);
			}
		});
	}, {
		threshold: 0.12,
		rootMargin: '0px 0px -36px 0px'
	});

	reveals.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   5. Animated Skill Progress Bars
   ========================================================================== */

function initSkillProgressBars() {
	const bars = document.querySelectorAll('.skill-progress-bar[data-width]');
	if (!bars.length) return;

	const fillBar = (bar) => {
		if (!bar.dataset.filled) {
			bar.style.width = bar.getAttribute('data-width');
			bar.dataset.filled = 'true';
		}
	};

	const observer = new IntersectionObserver((entries, obs) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				fillBar(entry.target);
				obs.unobserve(entry.target);
			}
		});
	}, { threshold: 0.2 });

	bars.forEach((bar) => observer.observe(bar));
}

/* ==========================================================================
   6. Stat Counter Animation
   ========================================================================== */

function initCounterAnimation() {
	const statNumbers = document.querySelectorAll('.stat-number');
	const statsSection = document.querySelector('.stats-grid');
	if (!statNumbers.length || !statsSection) return;

	let animated = false;

	const observer = new IntersectionObserver((entries, obs) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting && !animated) {
				animated = true;
				obs.unobserve(entry.target);

				statNumbers.forEach((counter) => {
					const target = Number(counter.getAttribute('data-target')) || 0;
					const duration = 1500;
					const startTime = performance.now();

					function step(now) {
						const progress = Math.min((now - startTime) / duration, 1);
						const eased = 1 - Math.pow(1 - progress, 3);
						counter.textContent = Math.round(eased * target);
						if (progress < 1) {
							requestAnimationFrame(step);
						} else {
							counter.textContent = target;
						}
					}

					requestAnimationFrame(step);
				});
			}
		});
	}, { threshold: 0.4 });

	observer.observe(statsSection);
}

/* ==========================================================================
   7. Skill Category Filtering Tabs (Race-Condition Safe)
   ========================================================================== */

function initSkillTabs() {
	const tabBtns = document.querySelectorAll('.skill-tab-btn');
	const skillCards = document.querySelectorAll('.skill-card');
	const timers = new WeakMap();

	tabBtns.forEach((btn) => {
		btn.addEventListener('click', () => {
			tabBtns.forEach((b) => b.classList.remove('active'));
			btn.classList.add('active');

			const filter = btn.getAttribute('data-tab');

			skillCards.forEach((card) => {
				if (timers.has(card)) {
					clearTimeout(timers.get(card));
					timers.delete(card);
				}

				const category = card.getAttribute('data-category');
				const matches = filter === 'all' || category === filter;

				if (matches) {
					card.classList.add('active');
					card.style.display = 'block';
					const bar = card.querySelector('.skill-progress-bar[data-width]');
					if (bar && !bar.dataset.filled) {
						bar.style.width = bar.getAttribute('data-width');
						bar.dataset.filled = 'true';
					}
					requestAnimationFrame(() => {
						card.style.opacity = '1';
						card.style.transform = 'translateY(0)';
					});
				} else {
					card.style.opacity = '0';
					card.style.transform = 'translateY(14px)';
					const id = setTimeout(() => {
						card.style.display = 'none';
						timers.delete(card);
					}, 260);
					timers.set(card, id);
				}
			});
		});
	});
}

/* ==========================================================================
   8. Project Gallery Category Filtering (Race-Condition Safe)
   ========================================================================== */

function initProjectFilters() {
	const filterBtns = document.querySelectorAll('.filter-btn');
	const projectCards = document.querySelectorAll('.project-card');
	const timers = new WeakMap();

	filterBtns.forEach((btn) => {
		btn.addEventListener('click', () => {
			filterBtns.forEach((b) => b.classList.remove('active'));
			btn.classList.add('active');

			const filter = btn.getAttribute('data-filter');

			projectCards.forEach((card) => {
				if (timers.has(card)) {
					clearTimeout(timers.get(card));
					timers.delete(card);
				}

				const category = card.getAttribute('data-category');
				const matches = filter === 'all' || category === filter;

				if (matches) {
					card.classList.add('active');
					card.style.display = 'flex';
					requestAnimationFrame(() => {
						card.style.opacity = '1';
						card.style.transform = 'scale(1)';
					});
				} else {
					card.style.opacity = '0';
					card.style.transform = 'scale(0.96)';
					const id = setTimeout(() => {
						card.style.display = 'none';
						timers.delete(card);
					}, 260);
					timers.set(card, id);
				}
			});
		});
	});
}

/* ==========================================================================
   9. Project Quick-View Modal
   ========================================================================== */

function initProjectModal() {
	const modal = document.getElementById('projectModal');
	if (!modal) return;

	const imgEl = document.getElementById('modalProjectImg');
	const catEl = document.getElementById('modalProjectCategory');
	const titleEl = document.getElementById('modalProjectTitle');
	const descEl = document.getElementById('modalProjectDesc');
	const highlightsEl = document.getElementById('modalProjectHighlights');
	const techEl = document.getElementById('modalProjectTech');
	const urlEl = document.getElementById('modalProjectUrl');
	const closeBtn = document.getElementById('closeProjectModal');
	const dismissBtn = document.getElementById('modalDismissBtn');

	function openModal(card) {
		imgEl.src = card.dataset.projectImg || '';
		imgEl.alt = card.dataset.projectTitle || 'Project Preview';
		catEl.textContent = card.dataset.projectCategory || '';
		titleEl.textContent = card.dataset.projectTitle || '';
		descEl.textContent = card.dataset.projectDesc || '';
		urlEl.href = card.dataset.projectUrl || '#';

		highlightsEl.innerHTML = '';
		const highlights = (card.dataset.projectHighlights || '').split('|').filter(Boolean);
		highlights.forEach((item) => {
			const li = document.createElement('li');
			li.textContent = item.trim();
			highlightsEl.appendChild(li);
		});

		techEl.innerHTML = '';
		const techs = (card.dataset.projectTech || '').split(',').filter(Boolean);
		techs.forEach((tech) => {
			const span = document.createElement('span');
			span.className = 'tech-tag';
			span.textContent = tech.trim();
			techEl.appendChild(span);
		});

		modal.hidden = false;
		document.body.classList.add('no-scroll');
		closeBtn.focus();
	}

	function closeModal() {
		modal.hidden = true;
		document.body.classList.remove('no-scroll');
	}

	document.querySelectorAll('.project-quickview-btn').forEach((btn) => {
		btn.addEventListener('click', (e) => {
			e.preventDefault();
			const card = btn.closest('.project-card');
			if (card) openModal(card);
		});
	});

	closeBtn?.addEventListener('click', closeModal);
	dismissBtn?.addEventListener('click', closeModal);
	modal.addEventListener('click', (e) => {
		if (e.target === modal) closeModal();
	});

	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape' && !modal.hidden) closeModal();
	});
}

/* ==========================================================================
   10. Navigation Bar Scroll State, Scroll Spy & Mobile Drawer
   ========================================================================== */

function initNavbar() {
	const navbar = document.getElementById('navbar');
	const mobileToggle = document.getElementById('mobile-toggle');
	const navMenu = document.getElementById('nav-menu');
	const mobileBackdrop = document.getElementById('mobileBackdrop');
	const navLinks = document.querySelectorAll('.nav-link');
	const navCloseTargets = document.querySelectorAll('.nav-link, .nav-cta-btn');
	const sections = document.querySelectorAll('section[id]');

	function closeMobileMenu() {
		if (!navMenu || !mobileToggle) return;
		navMenu.classList.remove('active');
		mobileToggle.classList.remove('open');
		mobileToggle.setAttribute('aria-expanded', 'false');
		mobileBackdrop?.classList.remove('active');
		document.body.classList.remove('no-scroll');
	}

	function updateScrollSpy() {
		if (window.scrollY > 50) {
			navbar?.classList.add('scrolled');
		} else {
			navbar?.classList.remove('scrolled');
		}

		let currentSectionId = 'home';
		const scrollPos = window.scrollY + 140;
		const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

		if (nearBottom && sections.length) {
			currentSectionId = sections[sections.length - 1].getAttribute('id');
		} else {
			sections.forEach((section) => {
				const top = section.offsetTop;
				const height = section.offsetHeight;
				if (scrollPos >= top && scrollPos < top + height) {
					currentSectionId = section.getAttribute('id');
				}
			});
		}

		navLinks.forEach((link) => {
			link.classList.toggle('active', link.getAttribute('href') === `#${currentSectionId}`);
		});
	}

	window.addEventListener('scroll', updateScrollSpy, { passive: true });
	updateScrollSpy();

	if (mobileToggle && navMenu) {
		mobileToggle.addEventListener('click', () => {
			const isOpen = navMenu.classList.toggle('active');
			mobileToggle.classList.toggle('open', isOpen);
			mobileToggle.setAttribute('aria-expanded', String(isOpen));
			mobileBackdrop?.classList.toggle('active', isOpen);
			document.body.classList.toggle('no-scroll', isOpen);
		});

		navCloseTargets.forEach((el) => el.addEventListener('click', closeMobileMenu));
		mobileBackdrop?.addEventListener('click', closeMobileMenu);

		document.addEventListener('keydown', (e) => {
			if (e.key === 'Escape' && navMenu.classList.contains('active')) {
				closeMobileMenu();
			}
		});
	}
}

/* ==========================================================================
   11. Top Scroll Progress Bar & Circular Back-To-Top Button
   ========================================================================== */

function initScrollIndicators() {
	const scrollProgress = document.getElementById('scrollProgress');
	const backToTopBtn = document.getElementById('backToTop');
	const ring = document.getElementById('backToTopRing');
	const circumference = 2 * Math.PI * 23; // r = 23

	function onScroll() {
		const scrollTop = window.scrollY;
		const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
		const ratio = maxScroll > 0 ? Math.min(Math.max(scrollTop / maxScroll, 0), 1) : 0;

		if (scrollProgress) {
			scrollProgress.style.width = `${ratio * 100}%`;
		}

		if (ring) {
			ring.style.strokeDashoffset = `${circumference * (1 - ratio)}`;
		}

		if (backToTopBtn) {
			backToTopBtn.classList.toggle('show', scrollTop > 380);
		}
	}

	window.addEventListener('scroll', onScroll, { passive: true });
	onScroll();

	backToTopBtn?.addEventListener('click', (e) => {
		e.preventDefault();
		window.scrollTo({ top: 0, behavior: 'smooth' });
	});
}

/* ==========================================================================
   12. Interactive Cursor Spotlight on Glass Cards
   ========================================================================== */

function initSpotlightCards() {
	if (window.matchMedia('(pointer: coarse)').matches) return;

	document.querySelectorAll('.glass-card').forEach((card) => {
		card.addEventListener('mousemove', (e) => {
			const rect = card.getBoundingClientRect();
			card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
			card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
		});
	});
}

/* ==========================================================================
   13. One-Click Copy Email Utility
   ========================================================================== */

function copyEmailAddress(email) {
	if (navigator.clipboard && navigator.clipboard.writeText) {
		navigator.clipboard.writeText(email).then(() => {
			showToast('Email copied to clipboard!');
		}).catch(() => fallbackCopy(email));
	} else {
		fallbackCopy(email);
	}
}

function fallbackCopy(text) {
	const temp = document.createElement('textarea');
	temp.value = text;
	temp.style.position = 'fixed';
	temp.style.opacity = '0';
	document.body.appendChild(temp);
	temp.select();
	try {
		document.execCommand('copy');
		showToast('Email copied to clipboard!');
	} catch {
		showToast(`Email: ${text}`);
	}
	temp.remove();
}

function initCopyEmail() {
	document.querySelectorAll('[data-copy-email]').forEach((btn) => {
		btn.addEventListener('click', () => {
			const email = btn.getAttribute('data-copy-email');
			if (email) copyEmailAddress(email);
		});
	});
}

/* ==========================================================================
   14. Dynamic Accent Theme Switcher
   ========================================================================== */

const ACCENT_THEMES = [
	{ id: 'violet', label: 'Cosmic Violet' },
	{ id: 'cyan', label: 'Ocean Cyan' },
	{ id: 'emerald', label: 'Emerald Matrix' }
];

function applyAccentTheme(themeId, notify = false) {
	const match = ACCENT_THEMES.find((t) => t.id === themeId) || ACCENT_THEMES[0];
	document.documentElement.setAttribute('data-theme', match.id);
	try {
		localStorage.setItem('arpit_accent_theme', match.id);
	} catch {
		// Ignore storage errors in private browsing
	}
	if (notify) showToast(`Theme: ${match.label}`);
}

function cycleAccentTheme() {
	const current = document.documentElement.getAttribute('data-theme') || 'violet';
	const idx = ACCENT_THEMES.findIndex((t) => t.id === current);
	const next = ACCENT_THEMES[(idx + 1) % ACCENT_THEMES.length];
	applyAccentTheme(next.id, true);
}

function initThemeSwitcher() {
	try {
		const saved = localStorage.getItem('arpit_accent_theme');
		if (saved) applyAccentTheme(saved, false);
	} catch {
		// Ignore storage errors
	}

	const toggleBtn = document.getElementById('themeToggle');
	toggleBtn?.addEventListener('click', cycleAccentTheme);
}

/* ==========================================================================
   15. Quick Command Palette (Cmd/Ctrl + K)
   ========================================================================== */

function initCommandPalette() {
	const palette = document.getElementById('commandPalette');
	const input = document.getElementById('cmdInput');
	const list = document.getElementById('cmdList');
	const triggers = [
		document.getElementById('cmdTrigger'),
		document.getElementById('footerCmdTrigger')
	].filter(Boolean);

	if (!palette || !input || !list) return;

	const actions = [
		{ label: 'Go to Home', tag: 'Section', run: () => jumpTo('#home') },
		{ label: 'Go to About Me', tag: 'Section', run: () => jumpTo('#about') },
		{ label: 'Go to Work Experience', tag: 'Section', run: () => jumpTo('#experience') },
		{ label: 'Go to Skills & Technologies', tag: 'Section', run: () => jumpTo('#skills') },
		{ label: 'Go to Featured Works', tag: 'Section', run: () => jumpTo('#works') },
		{ label: 'Go to Contact', tag: 'Section', run: () => jumpTo('#contact') },
		{ label: 'Copy Email (arpitsinghrajput34@gmail.com)', tag: 'Action', run: () => copyEmailAddress('arpitsinghrajput34@gmail.com') },
		{
			label: 'Download Resume (PDF)',
			tag: 'Download',
			run: () => {
				const a = document.createElement('a');
				a.href = 'assets/ARPIT_RESUME.pdf';
				a.download = 'Arpit_Resume.pdf';
				a.click();
				showToast('Downloading Resume...');
			}
		},
		{
			label: 'Open GitHub Profile',
			tag: 'External',
			run: () => window.open('https://github.com/arpitsinghDev', '_blank', 'noopener,noreferrer')
		},
		{ label: 'Switch Accent Theme Palette', tag: 'Theme', run: () => cycleAccentTheme() }
	];

	let filtered = [...actions];
	let selectedIdx = 0;

	function jumpTo(selector) {
		const target = document.querySelector(selector);
		if (target) target.scrollIntoView({ behavior: 'smooth' });
	}

	function renderList() {
		list.innerHTML = '';
		if (!filtered.length) {
			list.innerHTML = '<li class="cmd-empty">No matching commands found.</li>';
			return;
		}

		filtered.forEach((item, idx) => {
			const li = document.createElement('li');
			li.className = `cmd-item${idx === selectedIdx ? ' selected' : ''}`;
			li.setAttribute('role', 'option');
			li.setAttribute('aria-selected', String(idx === selectedIdx));
			li.innerHTML = `
				<span class="cmd-item-left">${item.label}</span>
				<span class="cmd-item-tag">${item.tag}</span>
			`;
			li.addEventListener('mouseenter', () => {
				selectedIdx = idx;
				updateSelection();
			});
			li.addEventListener('click', () => execute(item));
			list.appendChild(li);
		});
	}

	function updateSelection() {
		list.querySelectorAll('.cmd-item').forEach((el, idx) => {
			const active = idx === selectedIdx;
			el.classList.toggle('selected', active);
			el.setAttribute('aria-selected', String(active));
			if (active) el.scrollIntoView({ block: 'nearest' });
		});
	}

	function openPalette() {
		palette.hidden = false;
		document.body.classList.add('no-scroll');
		input.value = '';
		filtered = [...actions];
		selectedIdx = 0;
		renderList();
		setTimeout(() => input.focus(), 20);
	}

	function closePalette() {
		palette.hidden = true;
		document.body.classList.remove('no-scroll');
	}

	function execute(item) {
		closePalette();
		item.run();
	}

	triggers.forEach((btn) => btn.addEventListener('click', openPalette));

	palette.addEventListener('click', (e) => {
		if (e.target === palette) closePalette();
	});

	input.addEventListener('input', () => {
		const q = input.value.trim().toLowerCase();
		filtered = actions.filter((a) =>
			a.label.toLowerCase().includes(q) || a.tag.toLowerCase().includes(q)
		);
		selectedIdx = 0;
		renderList();
	});

	document.addEventListener('keydown', (e) => {
		if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			if (palette.hidden) openPalette();
			else closePalette();
			return;
		}

		if (palette.hidden) return;

		if (e.key === 'Escape') {
			e.preventDefault();
			closePalette();
		} else if (e.key === 'ArrowDown') {
			e.preventDefault();
			if (filtered.length) {
				selectedIdx = (selectedIdx + 1) % filtered.length;
				updateSelection();
			}
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			if (filtered.length) {
				selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
				updateSelection();
			}
		} else if (e.key === 'Enter' && filtered[selectedIdx]) {
			e.preventDefault();
			execute(filtered[selectedIdx]);
		}
	});
}

/* ==========================================================================
   16. Contact Form Handling (Native Fetch + Topic Chips + Direct Fallback)
   ========================================================================== */

function initContactForm() {
	const form = document.getElementById('contactForm');
	const responseMsg = document.getElementById('send-mess');
	const submitBtn = document.getElementById('send');
	const topicChips = document.querySelectorAll('.topic-chip');
	if (!form || !submitBtn) return;

	let selectedTopic = 'Full-Time Role';

	topicChips.forEach((chip) => {
		chip.addEventListener('click', () => {
			topicChips.forEach((c) => c.classList.remove('active'));
			chip.classList.add('active');
			selectedTopic = chip.getAttribute('data-topic') || 'General Inquiry';
		});
	});

	function setSubmitting(loading) {
		submitBtn.disabled = loading;
		const label = submitBtn.querySelector('.btn-label');
		const icon = submitBtn.querySelector('.btn-send-icon');
		const existingSpinner = submitBtn.querySelector('.btn-spinner');

		if (loading) {
			if (label) label.textContent = 'Sending...';
			if (icon) icon.style.display = 'none';
			if (!existingSpinner) {
				const spinner = document.createElement('span');
				spinner.className = 'btn-spinner';
				submitBtn.appendChild(spinner);
			}
		} else {
			if (label) label.textContent = 'Send Message';
			if (icon) icon.style.display = '';
			existingSpinner?.remove();
		}
	}

	function showMsg(html, type) {
		if (!responseMsg) return;
		responseMsg.innerHTML = html;
		responseMsg.className = `form-response-msg ${type}`;
	}

	form.addEventListener('submit', async (e) => {
		e.preventDefault();

		const emailInput = document.getElementById('email').value.trim();
		const messageInput = document.getElementById('message').value.trim();
		const mailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

		if (!emailInput || !messageInput) {
			showMsg('Please fill in all required fields.', 'error');
			return;
		}

		if (!mailFormat.test(emailInput)) {
			showMsg('Please enter a valid email address.', 'error');
			return;
		}

		setSubmitting(true);
		showMsg('Sending your message...', 'info');

		const fullMessage = `[${selectedTopic}] ${messageInput}`;
		const controller = new AbortController();
		const timeoutId = setTimeout(() => controller.abort(), 5000);

		try {
			const res = await fetch('https://arpitsingh.herokuapp.com/send', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email: emailInput, message: fullMessage }),
				signal: controller.signal
			});

			clearTimeout(timeoutId);

			if (!res.ok) throw new Error('Endpoint unavailable');

			showMsg('Thank you! Your message has been sent successfully.', 'success');
			showToast('Message sent successfully!');
			form.reset();
		} catch {
			clearTimeout(timeoutId);
			const subject = encodeURIComponent(`Portfolio Inquiry: ${selectedTopic}`);
			const body = encodeURIComponent(`From: ${emailInput}\n\n${messageInput}`);
			const mailtoHref = `mailto:arpitsinghrajput34@gmail.com?subject=${subject}&body=${body}`;
			showMsg(
				`Mail server is offline right now — <a href="${mailtoHref}">click here to send via your email app</a> or copy my email above.`,
				'info'
			);
		} finally {
			setSubmitting(false);
		}
	});
}
