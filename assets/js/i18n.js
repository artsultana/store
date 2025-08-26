// Enhanced i18n loader and applier for Art Sultana
(function () {
    var DICTS = {
		ar: {
			brand: { name: "سلطانة الفنون والديكورات الفاخرة" },
            nav: { home: "الرئيسية", products: "المنتجات", about: "حولنا", contact: "اتصل بنا", cart: "السلة", login: "تسجيل الدخول", profile: "الملف الشخصي", logout: "تسجيل الخروج", register: "إنشاء حساب", language: "اللغة" },
			hero: { title: "سلطانة الفنون والديكورات الفاخرة", subtitle: "اكتشف عالماً من الجمال والأناقة مع مجموعتنا المميزة من التحف الفنية والديكورات الراقية.", cta: "اكتشف المجموعة" },
			cart: { title: "سلة التسوق", empty: "السلة فارغة", totalLabel: "الإجمالي:", clear: "إفراغ السلة", checkout: "إتمام الطلب" },
			categories: { all: "جميع المنتجات", paintings: "اللوحات الفنية", sculptures: "المنحوتات", vases: "المزهريات", decorations: "الديكورات" },
			search: { placeholder: "🔍 ابحث عن قطعة فنية مميزة..." }
		},
		en: {
			brand: { name: "Sultana Arts & Luxury Decor" },
            nav: { home: "Home", products: "Products", about: "About", contact: "Contact", cart: "Cart", login: "Login", profile: "Profile", logout: "Logout", register: "Sign up", language: "Language" },
			hero: { title: "Sultana Arts & Luxury Decor", subtitle: "Discover a world of beauty and elegance with our curated selection of art and premium decor.", cta: "Explore Collection" },
			cart: { title: "Shopping Cart", empty: "Your cart is empty", totalLabel: "Total:", clear: "Clear Cart", checkout: "Checkout" },
			categories: { all: "All Products", paintings: "Paintings", sculptures: "Sculptures", vases: "Vases", decorations: "Decor" },
			search: { placeholder: "🔍 Search for a special art piece..." }
		}
	};
	var currentLang = 'ar';

	function getPreferredLanguage() {
		try {
			var saved = localStorage.getItem('lang');
			if (saved) return saved;
		} catch (e) {}
		var navLang = (navigator.language || navigator.userLanguage || 'ar').toLowerCase();
		return navLang.indexOf('ar') === 0 ? 'ar' : 'en';
	}

	function setDir(lang) {
		var html = document.documentElement;
		html.setAttribute('lang', lang);
		if (lang === 'ar') {
			html.setAttribute('dir', 'rtl');
		} else {
			html.setAttribute('dir', 'ltr');
		}
	}

	function applyTranslations(dict) {
		var nodes = document.querySelectorAll('[data-i18n]');
		nodes.forEach(function (el) {
			var key = el.getAttribute('data-i18n');
			if (!key) return;
			var value = key.split('.').reduce(function (acc, part) {
				return (acc && typeof acc === 'object') ? acc[part] : undefined;
			}, dict);
			if (typeof value === 'undefined') return;
			var targetAttr = el.getAttribute('data-i18n-attr');
			if (targetAttr) {
				el.setAttribute(targetAttr, value);
			} else {
				el.textContent = value;
			}
		});
	}

	function loadLanguage(lang) {
		var useEmbedded = (location.protocol === 'file:');
		var promise;
		if (useEmbedded) {
			promise = Promise.resolve(DICTS[lang] || DICTS.ar);
		} else {
			promise = fetch('assets/i18n/' + lang + '.json').then(function (r) { return r.json(); }).catch(function () { return DICTS[lang] || DICTS.ar; });
		}
		return promise.then(function (dict) {
			setDir(lang);
			applyTranslations(dict);
			try { localStorage.setItem('lang', lang); } catch (e) {}
			
			// Update language toggle button text
			var label = document.querySelector('#langToggle span');
			if (label && dict && dict.nav && dict.nav.language) {
				label.textContent = dict.nav.language;
			}
			
			// Update current language
			currentLang = lang;
			
			// Dispatch custom event for language change
			window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }));
		});
	}

	function initLanguageSystem() {
		// Initialize language toggle button
		var toggle = document.getElementById('langToggle');
		if (toggle && !toggle.__i18nBound) {
			toggle.addEventListener('click', function (e) {
				e.preventDefault();
				e.stopPropagation();
				
				// Close profile dropdown if open
				try { 
					var profileDropdown = document.getElementById('profileDropdown');
					if (profileDropdown) profileDropdown.classList.remove('open'); 
				} catch (e) {}
				
				// Toggle language dropdown
				var menuWrapper = document.getElementById('langDropdown');
				if (menuWrapper) {
					menuWrapper.classList.toggle('open');
				}
			});
			toggle.__i18nBound = true;
		}
		
		// Initialize language menu
		var menu = document.getElementById('langMenu');
		if (menu && !menu.__i18nBound) {
			menu.addEventListener('click', function (e) {
				var target = e.target.closest('[data-lang]');
				if (!target) return;
				e.preventDefault();
				var lang = target.getAttribute('data-lang');
				loadLanguage(lang);
				
				// Close dropdown after selection
				var wrapper = document.getElementById('langDropdown');
				if (wrapper) wrapper.classList.remove('open');
			});
			menu.__i18nBound = true;
		}
		
		// Close dropdown when clicking outside
		document.addEventListener('click', function (e) {
			var wrapper = document.getElementById('langDropdown');
			if (wrapper && !e.target.closest('#langDropdown')) {
				wrapper.classList.remove('open');
			}
		});
		
		// Close dropdown on escape key
		document.addEventListener('keydown', function (e) {
			if (e.key === 'Escape') {
				var wrapper = document.getElementById('langDropdown');
				if (wrapper) wrapper.classList.remove('open');
			}
		});
	}

	function init() {
		var lang = getPreferredLanguage();
		initLanguageSystem();
		loadLanguage(lang);
	}

    // Expose i18n API
    window.i18n = {
		setLanguage: loadLanguage,
		getCurrentLanguage: function() { return currentLang; },
		init: init
	};

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

