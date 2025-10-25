
        // Interactive elements for the dashboard
        document.getElementById('request-verification-btn').addEventListener('click', function() {
            alert('Redirecting to verification request page...');
            // In a real app, this would navigate to the verification request form
        });
        
        document.getElementById('view-profile-btn').addEventListener('click', function() {
            alert('Opening your public profile in a new tab...');
            // In a real app, this would open the public profile view
        });
        
        // Add hover effects to stat cards
        document.querySelectorAll('.stat-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
        
        // Simulate notification click
        document.querySelector('.notification-icon').addEventListener('click', function() {
            alert('You have 3 new notifications');
            this.querySelector('.notification-badge').style.display = 'none';
        });

// --- Editable name/title handlers ---
(function(){
    const fullnameEl = document.getElementById('user-fullname');
    const titleEl = document.getElementById('user-title');
    const initialsEl = document.getElementById('user-initials');
    const editNameBtn = document.getElementById('edit-name');
    const editTitleBtn = document.getElementById('edit-title');

    function computeInitials(name){
        if(!name) return '';
        const parts = name.trim().split(/\s+/).filter(Boolean);
        if(parts.length === 0) return '';
        if(parts.length === 1) return parts[0].slice(0,2).toUpperCase();
        return (parts[0][0] + (parts[1][0] || '')).toUpperCase();
    }

    function capitalizeFirst(word){
        if(!word) return '';
        const s = word.trim();
        return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
    }

    function applyName(name){
        const n = name || 'John Doe';
        if(fullnameEl) fullnameEl.textContent = n;
        if(initialsEl) initialsEl.textContent = computeInitials(n) || 'JD';
        // welcome name: first given name, Capitalized (first letter upper, rest lower)
        const first = (n.split(/\s+/)[0] || n);
        const welcome = capitalizeFirst(first);
        const welcomeEl = document.getElementById('welcome-name');
        if(welcomeEl) welcomeEl.textContent = welcome;
    }

    function applyTitle(title){
        if(titleEl) titleEl.textContent = title || 'UX Designer';
    }

    // Load from storage
    try{
        const storedName = localStorage.getItem('tv_user_fullname');
        const storedTitle = localStorage.getItem('tv_user_title');
        if(storedName) applyName(storedName);
        if(storedTitle) applyTitle(storedTitle);
    }catch(e){/* ignore storage errors */}

    if(editNameBtn){
        editNameBtn.addEventListener('click', function(){
            const current = (fullnameEl && fullnameEl.textContent) || '';
            const newName = window.prompt('Enter full name', current);
            if(newName !== null){
                try{ localStorage.setItem('tv_user_fullname', newName.trim()); }catch(e){}
                applyName(newName.trim());
                // fire storage event for same-tab listeners
                window.dispatchEvent(new Event('storage'));
            }
        });
    }

    if(editTitleBtn){
        editTitleBtn.addEventListener('click', function(){
            const current = (titleEl && titleEl.textContent) || '';
            const newTitle = window.prompt('Enter professional title', current);
            if(newTitle !== null){
                try{ localStorage.setItem('tv_user_title', newTitle.trim()); }catch(e){}
                applyTitle(newTitle.trim());
                window.dispatchEvent(new Event('storage'));
            }
        });
    }

    window.addEventListener('storage', function(){
        try{
            const n = localStorage.getItem('tv_user_fullname');
            const t = localStorage.getItem('tv_user_title');
            if(n) applyName(n);
            if(t) applyTitle(t);
        }catch(e){}
    });
})();