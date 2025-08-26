// Global site script for Art Sultana - Enhanced Performance & Functionality

document.addEventListener('DOMContentLoaded', function onDomReady() {
	// Performance optimization: Use passive listeners for better scroll performance
	const passiveOptions = { passive: true };
	
	// استرجاع السلة من التخزين المحلي إن وجدت
	try {
		var storedCart = localStorage.getItem('cart');
		if (storedCart) {
			var parsed = JSON.parse(storedCart);
			if (parsed) {
				window.cartData = parsed;
				window.cart = parsed;
				if (typeof window.updateCartDisplay === 'function') {
					window.updateCartDisplay();
				}
			}
		}
	} catch (e) { /* تجاهل أخطاء التخزين */ }

	// حفظ السلة تلقائياً قبل مغادرة الصفحة
	window.addEventListener('beforeunload', function persistCart() {
		try {
			if (window.cart) {
				localStorage.setItem('cart', JSON.stringify(window.cart));
			}
		} catch (e) { /* تجاهل أخطاء التخزين */ }
	});

	// Enhanced Dropdown Management System
	initializeDropdowns();
	
	// Enhanced User Session Management
	initializeUserSession();
	
	// Performance: Throttled scroll handling
	initializeSmoothScrolling();
	
	// Enhanced Cart Functionality
	initializeEnhancedCart();
});

// Enhanced Dropdown System with Better Performance
function initializeDropdowns() {
	const profileDropdown = document.getElementById('profileDropdown');
	const langDropdown = document.getElementById('langDropdown');
	
	if (profileDropdown) {
		const profileToggle = document.getElementById('profileToggle');
		if (profileToggle) {
			profileToggle.addEventListener('click', function(e) {
				e.preventDefault();
				e.stopPropagation();
				
				// Close other dropdowns
				closeDropdown(langDropdown);
				
				// Toggle current dropdown
				toggleDropdown(profileDropdown);
			});
		}
	}
	
	if (langDropdown) {
		const langToggle = document.getElementById('langToggle');
		if (langToggle) {
			langToggle.addEventListener('click', function(e) {
				e.preventDefault();
				e.stopPropagation();
				
				// Close other dropdowns
				closeDropdown(profileDropdown);
				
				// Toggle current dropdown
				toggleDropdown(langDropdown);
			});
		}
		
		// Handle language selection
		const langMenu = document.getElementById('langMenu');
		if (langMenu) {
			langMenu.addEventListener('click', function(e) {
				const langLink = e.target.closest('[data-lang]');
				if (langLink) {
					e.preventDefault();
					const lang = langLink.getAttribute('data-lang');
					if (window.i18n && window.i18n.setLanguage) {
						window.i18n.setLanguage(lang);
					}
					closeDropdown(langDropdown);
				}
			});
		}
	}
	
	// Close dropdowns when clicking outside
	document.addEventListener('click', function(e) {
		if (!e.target.closest('.dropdown')) {
			closeDropdown(profileDropdown);
			closeDropdown(langDropdown);
		}
	});
	
	// Close dropdowns on escape key
	document.addEventListener('keydown', function(e) {
		if (e.key === 'Escape') {
			closeDropdown(profileDropdown);
			closeDropdown(langDropdown);
		}
	});
}

function toggleDropdown(dropdown) {
	if (!dropdown) return;
	
	const isOpen = dropdown.classList.contains('open');
	
	// Close all dropdowns first
	document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('open'));
	
	// Open current dropdown if it wasn't open
	if (!isOpen) {
		dropdown.classList.add('open');
	}
}

function closeDropdown(dropdown) {
	if (dropdown) {
		dropdown.classList.remove('open');
	}
}

// Enhanced User Session Management
function initializeUserSession() {
	try {
		var user = null;
		var userJson = localStorage.getItem('user');
		if (userJson) user = JSON.parse(userJson);
		
		updateUserInterface(user);
		
		// Handle logout
		var logoutBtn = document.getElementById('logoutBtn');
		if (logoutBtn && !logoutBtn.__bound) {
			logoutBtn.addEventListener('click', function (e) {
				e.preventDefault();
				logoutUser();
			});
			logoutBtn.__bound = true;
		}
	} catch (e) {
		console.warn('User session initialization failed:', e);
	}
}

function updateUserInterface(user) {
	const userNameEl = document.getElementById('userName');
	const profileLink = document.getElementById('profileLink');
	const logoutBtn = document.getElementById('logoutBtn');
	const profileLogin = document.getElementById('profileLogin');
	const profileRegister = document.getElementById('profileRegister');
	
	if (user && user.username) {
		if (userNameEl) userNameEl.textContent = user.username;
		if (profileLink) profileLink.style.display = '';
		if (logoutBtn) logoutBtn.style.display = '';
		if (profileLogin) profileLogin.style.display = 'none';
		if (profileRegister) profileRegister.style.display = 'none';
	} else {
		if (userNameEl) userNameEl.textContent = 'حسابي';
		if (profileLink) profileLink.style.display = 'none';
		if (logoutBtn) logoutBtn.style.display = 'none';
		if (profileLogin) profileLogin.style.display = '';
		if (profileRegister) profileRegister.style.display = '';
	}
}

function logoutUser() {
	try {
		localStorage.removeItem('user');
		updateUserInterface(null);
		location.reload();
	} catch (e) {
		console.warn('Logout failed:', e);
	}
}

// Enhanced Smooth Scrolling with Performance Optimization
function initializeSmoothScrolling() {
	let ticking = false;
	
	function updateScroll() {
		const header = document.querySelector('header');
		if (header) {
			if (window.scrollY > 100) {
				header.classList.add('scrolled');
			} else {
				header.classList.remove('scrolled');
			}
		}
		ticking = false;
	}
	
	function requestTick() {
		if (!ticking) {
			requestAnimationFrame(updateScroll);
			ticking = true;
		}
	}
	
	window.addEventListener('scroll', requestTick, { passive: true });
}

// Enhanced Cart System
function initializeEnhancedCart() {
	// Initialize cart counter display
	updateCartCounter();
	
	// Enhanced cart persistence
	window.addEventListener('storage', function(e) {
		if (e.key === 'cart') {
			try {
				const newCart = JSON.parse(e.newValue || '[]');
				window.cart = newCart;
				updateCartCounter();
			} catch (e) {}
		}
	});
}

function updateCartCounter() {
	const counter = document.getElementById('cartCounter');
	if (counter && window.cart) {
		const itemCount = window.cart.length || 0;
		if (itemCount > 0) {
			counter.textContent = itemCount;
			counter.style.display = 'inline';
		} else {
			counter.style.display = 'none';
		}
	}
}

// Enhanced Product Availability and Comments System
const defaultAvailability = {};

// Initialize from localStorage or seed from in-page product elements
function ensureProductData() {
	try {
		const stored = JSON.parse(localStorage.getItem('productMeta') || '{}');
		const cards = document.querySelectorAll('.product-card');
		
		cards.forEach(card => {
			const productName = card.querySelector('.product-title')?.textContent?.trim();
			if (!productName) return;
			
			// Initialize availability
			if (!defaultAvailability[productName]) {
				defaultAvailability[productName] = stored[productName]?.available ?? true;
			}
			
			// Initialize comments
			if (!stored[productName]?.comments) {
				stored[productName] = { ...stored[productName], comments: [] };
			}
			
			// Render availability and comments
			renderProductAvailability(card, productName);
			renderProductComments(card, productName);
		});
		
		// Save updated data
		localStorage.setItem('productMeta', JSON.stringify(stored));
	} catch (e) {
		console.warn('Product data initialization failed:', e);
	}
}

// Enhanced Product Availability Rendering
function renderProductAvailability(card, productName) {
	const availability = defaultAvailability[productName];
	const availabilityEl = card.querySelector('.product-availability');
	
	if (availabilityEl) {
		availabilityEl.className = `product-availability ${availability ? 'available' : 'unavailable'}`;
		availabilityEl.textContent = availability ? 'متوفر' : 'غير متوفر';
	}
}

// Enhanced Comments Rendering with Better Performance
function renderProductComments(card, productName) {
	try {
		const stored = JSON.parse(localStorage.getItem('productMeta') || '{}');
		const productData = stored[productName] || {};
		const comments = productData.comments || [];
		
		let commentsContainer = card.querySelector('.comments-section');
		if (!commentsContainer) {
			commentsContainer = document.createElement('div');
			commentsContainer.className = 'comments-section';
			card.appendChild(commentsContainer);
		}
		
		// Render comment form
		renderCommentForm(commentsContainer, productName);
		
		// Render existing comments
		renderCommentsList(commentsContainer, comments);
		
	} catch (e) {
		console.warn('Comments rendering failed:', e);
	}
}

function renderCommentForm(container, productName) {
	let form = container.querySelector('.comment-form');
	if (!form) {
		form = document.createElement('div');
		form.className = 'comment-form';
		form.innerHTML = `
			<h4>أضف تعليقك</h4>
			<div class="form-group">
				<label for="comment-author-${productName}">اسمك:</label>
				<input type="text" id="comment-author-${productName}" class="comment-author" placeholder="أدخل اسمك" required>
			</div>
			<div class="form-group">
				<label for="comment-text-${productName}">تعليقك:</label>
				<textarea id="comment-text-${productName}" class="comment-text" placeholder="اكتب تعليقك هنا..." required></textarea>
			</div>
			<button type="button" class="btn-primary" onclick="submitComment('${productName}')">
				<i class="fas fa-paper-plane"></i> إرسال التعليق
			</button>
		`;
		container.appendChild(form);
	}
}

function renderCommentsList(container, comments) {
	let list = container.querySelector('.comments-list');
	if (!list) {
		list = document.createElement('div');
		list.className = 'comments-list';
		container.appendChild(list);
	}
	
	if (comments.length === 0) {
		list.innerHTML = '<p style="text-align: center; color: var(--text-medium);">لا توجد تعليقات بعد</p>';
		return;
	}
	
	list.innerHTML = comments.map(comment => `
		<div class="comment-item">
			<div class="comment-author">${comment.author}</div>
			<div class="comment-date">${comment.date}</div>
			<div class="comment-text">${comment.text}</div>
		</div>
	`).join('');
}

// Enhanced Comment Submission
function submitComment(productName) {
	try {
		const authorEl = document.getElementById(`comment-author-${productName}`);
		const textEl = document.getElementById(`comment-text-${productName}`);
		
		if (!authorEl || !textEl) return;
		
		const author = authorEl.value.trim();
		const text = textEl.value.trim();
		
		if (!author || !text) {
			alert('يرجى ملء جميع الحقول');
			return;
		}
		
		const comment = {
			author: author,
			text: text,
			date: new Date().toLocaleDateString('ar-SA')
		};
		
		// Save comment
		const stored = JSON.parse(localStorage.getItem('productMeta') || '{}');
		if (!stored[productName]) stored[productName] = {};
		if (!stored[productName].comments) stored[productName].comments = [];
		stored[productName].comments.push(comment);
		localStorage.setItem('productMeta', JSON.stringify(stored));
		
		// Clear form
		authorEl.value = '';
		textEl.value = '';
		
		// Refresh comments
		const card = document.querySelector(`[data-product="${productName}"]`) || 
					Array.from(document.querySelectorAll('.product-card')).find(card => 
						card.querySelector('.product-title')?.textContent?.trim() === productName
					);
		
		if (card) {
			renderProductComments(card, productName);
		}
		
		// Show success message
		showNotification('تم إرسال التعليق بنجاح!', 'success');
		
	} catch (e) {
		console.error('Comment submission failed:', e);
		showNotification('حدث خطأ أثناء إرسال التعليق', 'error');
	}
}

// Enhanced Notification System
function showNotification(message, type = 'info') {
	const notification = document.createElement('div');
	notification.className = `notification notification-${type}`;
	notification.style.cssText = `
		position: fixed;
		top: 20px;
		right: 20px;
		background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3'};
		color: white;
		padding: 1rem 1.5rem;
		border-radius: 8px;
		box-shadow: 0 4px 12px rgba(0,0,0,0.15);
		z-index: 10000;
		transform: translateX(100%);
		transition: transform 0.3s ease;
	`;
	notification.textContent = message;
	
	document.body.appendChild(notification);
	
	// Animate in
	setTimeout(() => {
		notification.style.transform = 'translateX(0)';
	}, 100);
	
	// Remove after 3 seconds
	setTimeout(() => {
		notification.style.transform = 'translateX(100%)';
		setTimeout(() => {
			if (notification.parentNode) {
				notification.parentNode.removeChild(notification);
			}
		}, 300);
	}, 3000);
}

// Initialize everything when DOM is ready
if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', function() {
		ensureProductData();
	});
} else {
	ensureProductData();
}


