export class FilterManager {
  constructor(projects, industries, yearRange, areaRange) {
    this.allProjects = projects;
    this.industries = industries;
    this.yearRange = yearRange;
    this.areaRange = areaRange;
    
    this.currentFilters = {
      yearMin: yearRange.min,
      yearMax: yearRange.max,
      areaMin: areaRange.min,
      areaMax: areaRange.max,
      industries: [...industries],
      sort: 'newest'
    };
    
    this.init();
  }
  
  init() {
    this.bindElements();
    this.attachEventListeners();
    this.updateSliderValues();
  }
  
  bindElements() {
    // DOM elements
    this.projectsGrid = document.getElementById('projectsGrid');
    this.resultsCount = document.getElementById('resultsCount');
    this.noResults = document.getElementById('noResults');
    
    // Slider elements
    this.yearMinSlider = document.getElementById('yearMin');
    this.yearMaxSlider = document.getElementById('yearMax');
    this.areaMinSlider = document.getElementById('areaMin');
    this.areaMaxSlider = document.getElementById('areaMax');
    
    // Value display elements
    this.yearMinValue = document.getElementById('yearMinValue');
    this.yearMaxValue = document.getElementById('yearMaxValue');
    this.areaMinValue = document.getElementById('areaMinValue');
    this.areaMaxValue = document.getElementById('areaMaxValue');
    
    // Other controls
    this.sortSelect = document.getElementById('sortSelect');
    this.industryCheckboxes = document.querySelectorAll('.industry-checkbox');
    this.resetButton = document.getElementById('resetFilters');
    this.clearFiltersBtn = document.getElementById('clearFiltersBtn');
  }
  
  updateSliderValues() {
    if (this.yearMinValue) this.yearMinValue.textContent = this.yearMinSlider.value;
    if (this.yearMaxValue) this.yearMaxValue.textContent = this.yearMaxSlider.value;
    if (this.areaMinValue) this.areaMinValue.textContent = this.areaMinSlider.value;
    if (this.areaMaxValue) this.areaMaxValue.textContent = this.areaMaxSlider.value;
    
    this.updateRangeFill('year');
    this.updateRangeFill('area');
  }
  
  updateRangeFill(type) {
    let sliderRange, minSlider, maxSlider, totalMin, totalMax;
    
    if (type === 'year') {
      sliderRange = document.querySelector('.range-container .slider-range');
      minSlider = this.yearMinSlider;
      maxSlider = this.yearMaxSlider;
      totalMin = this.yearRange.min;
      totalMax = this.yearRange.max;
    } else if (type === 'area') {
      sliderRange = document.getElementById('areaSliderRange');
      minSlider = this.areaMinSlider;
      maxSlider = this.areaMaxSlider;
      totalMin = this.areaRange.min;
      totalMax = this.areaRange.max;
    }
    
    if (!sliderRange || !minSlider || !maxSlider) return;
    
    const currentMin = parseInt(minSlider.value);
    const currentMax = parseInt(maxSlider.value);
    
    const range = totalMax - totalMin;
    const leftPercent = ((currentMin - totalMin) / range) * 100;
    const rightPercent = ((currentMax - totalMin) / range) * 100;
    
    sliderRange.style.left = `${leftPercent}%`;
    sliderRange.style.width = `${rightPercent - leftPercent}%`;
  }
  
  filterProjects() {
    let filtered = this.allProjects.filter(project => {
      // Year filter
      const projectYear = this.getProjectYear(project);
      if (projectYear && (projectYear < this.currentFilters.yearMin || projectYear > this.currentFilters.yearMax)) {
        return false;
      }

      // Industry filter
      if (project.industry && !this.currentFilters.industries.includes(project.industry)) {
        return false;
      }

      // Area filter
      const projectArea = this.getProjectArea(project);
      if (projectArea && (projectArea < this.currentFilters.areaMin || projectArea > this.currentFilters.areaMax)) {
        return false;
      }

      return true;
    });

    // Sort projects
    filtered.sort((a, b) => {
      switch (this.currentFilters.sort) {
        case 'newest':
          return new Date(b.date || 0) - new Date(a.date || 0);
        case 'oldest':
          return new Date(a.date || 0) - new Date(b.date || 0);
        case 'name-asc':
          return (a.name || '').localeCompare(b.name || '');
        case 'name-desc':
          return (b.name || '').localeCompare(a.name || '');
        default:
          return 0;
      }
    });

    return filtered;
  }
  
  getProjectYear(project) {
    if (!project.date) return null;
    return new Date(project.date).getFullYear();
  }
  
  getProjectArea(project) {
    if (!project.groundFloor) return null;
    const match = project.groundFloor.match(/(\d+)/);
    return match ? parseInt(match[0]) : null;
  }
  
  createProjectCardHTML(project) {
    const projectUrl = project.url || project.Id || 'unnamed-project';
    const year = project.date ? new Date(project.date).getFullYear() : null;
    const location = [project.city, project.region].filter(Boolean).join(', ');
    
    return `
      <article class="project-card">
        ${project.featuredImage ? `
          <div class="project-card-img-container">
            <img 
              src="${project.featuredImage}" 
              alt="${project.name}" 
              class="project-card-img"
              loading="lazy"
            />
            ${year ? `<div class="year-badge">${year}</div>` : ''}
          </div>
        ` : ''}
        
        <div class="project-card-content">
          <h3 class="project-name">
            <a href="/projects/${projectUrl}" class="project-title-link">
              ${project.name}
            </a>
          </h3>
          
          ${project.buildingType ? `
            <div class="building-type">${project.buildingType}</div>
          ` : ''}
          
          ${location ? `
            <div class="project-location">📍 ${location}</div>
          ` : ''}
        </div>
      </article>
    `;
  }
  
  renderProjects() {
    const filtered = this.filterProjects();
    
    if (this.resultsCount) {
      this.resultsCount.textContent = `${filtered.length} projects found`;
    }
    
    if (filtered.length === 0) {
      if (this.projectsGrid) this.projectsGrid.style.display = 'none';
      if (this.noResults) this.noResults.style.display = 'flex';
    } else {
      if (this.projectsGrid) this.projectsGrid.style.display = 'grid';
      if (this.noResults) this.noResults.style.display = 'none';
      
      if (this.projectsGrid) {
        this.projectsGrid.innerHTML = filtered.map(project => this.createProjectCardHTML(project)).join('');
      }
    }
  }
  
  resetAllFilters() {
    this.currentFilters = {
      yearMin: this.yearRange.min,
      yearMax: this.yearRange.max,
      areaMin: this.areaRange.min,
      areaMax: this.areaRange.max,
      industries: [...this.industries],
      sort: 'newest'
    };
    
    if (this.yearMinSlider) this.yearMinSlider.value = this.currentFilters.yearMin;
    if (this.yearMaxSlider) this.yearMaxSlider.value = this.currentFilters.yearMax;
    if (this.areaMinSlider) this.areaMinSlider.value = this.currentFilters.areaMin;
    if (this.areaMaxSlider) this.areaMaxSlider.value = this.currentFilters.areaMax;
    if (this.sortSelect) this.sortSelect.value = 'newest';
    
    this.industryCheckboxes.forEach(checkbox => {
      checkbox.checked = true;
    });
    
    this.updateSliderValues();
    this.renderProjects();
  }
  
  attachEventListeners() {
    // Year sliders
    if (this.yearMinSlider) {
      this.yearMinSlider.addEventListener('input', () => {
        this.currentFilters.yearMin = parseInt(this.yearMinSlider.value);
        if (this.currentFilters.yearMin > this.currentFilters.yearMax) {
          this.currentFilters.yearMax = this.currentFilters.yearMin;
          if (this.yearMaxSlider) this.yearMaxSlider.value = this.currentFilters.yearMin;
        }
        this.updateSliderValues();
        this.renderProjects();
      });
    }

    if (this.yearMaxSlider) {
      this.yearMaxSlider.addEventListener('input', () => {
        this.currentFilters.yearMax = parseInt(this.yearMaxSlider.value);
        if (this.currentFilters.yearMax < this.currentFilters.yearMin) {
          this.currentFilters.yearMin = this.currentFilters.yearMax;
          if (this.yearMinSlider) this.yearMinSlider.value = this.currentFilters.yearMax;
        }
        this.updateSliderValues();
        this.renderProjects();
      });
    }

    // Area sliders
    if (this.areaMinSlider) {
      this.areaMinSlider.addEventListener('input', () => {
        this.currentFilters.areaMin = parseInt(this.areaMinSlider.value);
        if (this.currentFilters.areaMin > this.currentFilters.areaMax) {
          this.currentFilters.areaMax = this.currentFilters.areaMin;
          if (this.areaMaxSlider) this.areaMaxSlider.value = this.currentFilters.areaMin;
        }
        this.updateSliderValues();
        this.renderProjects();
      });
    }

    if (this.areaMaxSlider) {
      this.areaMaxSlider.addEventListener('input', () => {
        this.currentFilters.areaMax = parseInt(this.areaMaxSlider.value);
        if (this.currentFilters.areaMax < this.currentFilters.areaMin) {
          this.currentFilters.areaMin = this.currentFilters.areaMax;
          if (this.areaMinSlider) this.areaMinSlider.value = this.currentFilters.areaMax;
        }
        this.updateSliderValues();
        this.renderProjects();
      });
    }

    // Sort select
    if (this.sortSelect) {
      this.sortSelect.addEventListener('change', () => {
        this.currentFilters.sort = this.sortSelect.value;
        this.renderProjects();
      });
    }

    // Industry checkboxes
    this.industryCheckboxes.forEach(checkbox => {
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
          if (!this.currentFilters.industries.includes(checkbox.value)) {
            this.currentFilters.industries.push(checkbox.value);
          }
        } else {
          this.currentFilters.industries = this.currentFilters.industries.filter(ind => ind !== checkbox.value);
        }
        this.renderProjects();
      });
    });

    // Reset buttons
    if (this.resetButton) this.resetButton.addEventListener('click', () => this.resetAllFilters());
    if (this.clearFiltersBtn) this.clearFiltersBtn.addEventListener('click', () => this.resetAllFilters());
  }
}