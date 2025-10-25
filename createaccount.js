// Password visibility toggles for password and confirm password
document.addEventListener('DOMContentLoaded', function() {
  function setupToggle({inputId, toggleId, openId, closedId}) {
    const input = document.getElementById(inputId);
    const toggle = document.getElementById(toggleId);
    const eyeOpen = document.getElementById(openId);
    const eyeClosed = document.getElementById(closedId);
    let visible = false;
    function togglePassword() {
      visible = !visible;
      input.type = visible ? 'text' : 'password';
  eyeOpen.style.display = visible ? 'none' : 'inline';
  eyeClosed.style.display = visible ? 'inline' : 'none';
      toggle.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
    }
    toggle.addEventListener('click', togglePassword);
    toggle.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        togglePassword();
      }
    });
  }
  setupToggle({inputId: 'password', toggleId: 'toggle-password', openId: 'eye-open-password', closedId: 'eye-closed-password'});
  setupToggle({inputId: 'confirmPassword', toggleId: 'toggle-confirm', openId: 'eye-open-confirm', closedId: 'eye-closed-confirm'});
});
    const tabs = {
      individual: document.getElementById("tab-individual"),
      company: document.getElementById("tab-company"),
      institution: document.getElementById("tab-institution")
    };

    const fields = {
      individual: document.getElementById("individualFields"),
      company: document.getElementById("companyFields"),
      institution: document.getElementById("institutionFields")
    };

    function switchTab(type) {
      Object.keys(tabs).forEach(key => {
        tabs[key].classList.remove("active");
        fields[key].classList.add("hidden");
      });
      tabs[type].classList.add("active");
      fields[type].classList.remove("hidden");
    }

    tabs.individual.addEventListener("click", () => switchTab("individual"));
    tabs.company.addEventListener("click", () => switchTab("company"));
    tabs.institution.addEventListener("click", () => switchTab("institution"));

    document.getElementById("signupForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const pw = document.getElementById("password").value;
      const cpw = document.getElementById("confirmPassword").value;
      if (pw !== cpw) {
        alert("Passwords do not match!");
        return;
      }
      alert("✅ Account created successfully!");
      window.location.href = "./index.html"; // redirect manually
    });