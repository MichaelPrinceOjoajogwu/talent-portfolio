// Password visibility toggle
document.addEventListener('DOMContentLoaded', function() {
	const passwordInput = document.getElementById('password-input');
	const toggle = document.getElementById('toggle-password');
	const eyeOpen = document.getElementById('eye-open');
	const eyeClosed = document.getElementById('eye-closed');
	let visible = false;

	function togglePassword() {
		visible = !visible;
		passwordInput.type = visible ? 'text' : 'password';
		eyeOpen.style.display = visible ? 'none' : '';
		eyeClosed.style.display = visible ? '' : 'none';
		toggle.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
	}

	toggle.addEventListener('click', togglePassword);
	toggle.addEventListener('keydown', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			togglePassword();
		}
	});
});
