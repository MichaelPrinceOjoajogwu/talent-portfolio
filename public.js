
        // Filter toggle functionality
        const filterToggle = document.querySelector('.filter-toggle');
        const filterGrid = document.querySelector('.filter-grid');
        const verifiedFilter = document.querySelector('.verified-badge-filter');
        
        let filtersVisible = true;
        
        filterToggle.addEventListener('click', function() {
            filtersVisible = !filtersVisible;
            
            if (filtersVisible) {
                filterGrid.style.display = 'grid';
                verifiedFilter.style.display = 'block';
                filterToggle.innerHTML = '<i class="fas fa-sliders-h"></i> <span>Hide Filters</span>';
            } else {
                filterGrid.style.display = 'none';
                verifiedFilter.style.display = 'none';
                filterToggle.innerHTML = '<i class="fas fa-sliders-h"></i> <span>Show Filters</span>';
            }
        });
        
        // Search tab functionality
        document.querySelectorAll('.search-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                document.querySelectorAll('.search-tab').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            });
        });
        
        // Save candidate functionality
        document.querySelectorAll('.action-btn.outline').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const icon = this.querySelector('i');
                if (icon.classList.contains('fa-heart')) {
                    icon.classList.remove('fa-heart');
                    icon.classList.add('fa-heart-circle-check');
                    this.style.color = 'var(--accent)';
                } else {
                    icon.classList.remove('fa-heart-circle-check');
                    icon.classList.add('fa-heart');
                    this.style.color = '';
                }
            });
        });
        
        // Candidate card click
        document.querySelectorAll('.candidate-card').forEach(card => {
            card.addEventListener('click', function() {
                alert('Opening candidate profile for ' + this.querySelector('.candidate-name').textContent);
            });
        });