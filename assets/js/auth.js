// Authentication System - persistent via localStorage

(function () {
	function loadUsers() {
		try {
			var raw = localStorage.getItem('users');
			if (raw) return JSON.parse(raw);
		} catch (e) {}
		// default seed
		return [ { username: 'admin', password: '1234' } ];
	}

	function saveUsers(users) {
		try { localStorage.setItem('users', JSON.stringify(users)); } catch (e) {}
	}

	function login(username, password) {
		var users = loadUsers();
		var user = users.find(function (u) { return u.username === username && u.password === password; });
		if (user) {
			try { localStorage.setItem('user', JSON.stringify({ username: user.username })); } catch (e) {}
			return 'Login successful';
		}
		return 'Invalid credentials';
	}

	function register(username, password) {
		username = (username || '').trim();
		password = (password || '').trim();
		if (username.length < 3) return 'Username must be at least 3 characters';
		if (password.length < 4) return 'Password must be at least 4 characters';
		var users = loadUsers();
		if (users.some(function (u) { return u.username === username; })) {
			return 'Username already exists';
		}
		users.push({ username: username, password: password });
		saveUsers(users);
		try { localStorage.setItem('user', JSON.stringify({ username: username })); } catch (e) {}
		return 'Registration successful';
	}

	function getCurrentUser() {
		try { var u = localStorage.getItem('user'); if (u) return JSON.parse(u); } catch (e) {}
		return null;
	}

	function logout() {
		try { localStorage.removeItem('user'); } catch (e) {}
		return true;
	}

	window.login = login;
	window.register = register;
	window.getCurrentUser = getCurrentUser;
	window.logout = logout;
})();

