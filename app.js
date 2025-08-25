// SocialHomes Property Management System - Enhanced JavaScript

class PropertyManagementSystem {
    constructor() {
        // Application data with enhanced structure
        this.data = {
            properties: [
                {
                    id: 1,
                    title: "Luxury 3BHK in Whitefield",
                    type: "Apartment",
                    purpose: "Sale",
                    price: 8500000,
                    area: 1450,
                    location: "Whitefield, Bengaluru",
                    bedrooms: 3,
                    bathrooms: 3,
                    amenities: ["Swimming Pool", "Gym", "Parking", "Security"],
                    status: "Available",
                    owner: "Rajesh Kumar",
                    images: ["property1.jpg", "property1_2.jpg"],
                    description: "Premium 3BHK apartment with modern amenities in prime Whitefield location",
                    dateAdded: "2024-08-15",
                    lastModified: "2024-08-24",
                    brokerage: {
                        type: "percentage",
                        value: 2,
                        calculatedAmount: 170000
                    },
                    shareCount: 15,
                    shareUrl: "https://socialhomes.com/share/property/1"
                },
                {
                    id: 2,
                    title: "Independent House in Koramangala",
                    type: "House",
                    purpose: "Rent",
                    price: 45000,
                    area: 2200,
                    location: "Koramangala, Bengaluru",
                    bedrooms: 4,
                    bathrooms: 3,
                    amenities: ["Parking", "Garden", "Power Backup"],
                    status: "Available",
                    owner: "Priya Sharma",
                    images: ["house1.jpg"],
                    description: "Spacious independent house with garden in Koramangala",
                    dateAdded: "2024-08-20",
                    lastModified: "2024-08-23",
                    brokerage: {
                        type: "fixed",
                        value: 50000,
                        calculatedAmount: 50000
                    },
                    shareCount: 8,
                    shareUrl: "https://socialhomes.com/share/property/2"
                },
                {
                    id: 3,
                    title: "Commercial Plot in Electronic City",
                    type: "Plot",
                    purpose: "Sale",
                    price: 12000000,
                    area: 3000,
                    location: "Electronic City, Bengaluru",
                    amenities: ["Main Road Access", "BMRDA Approved"],
                    status: "Available",
                    owner: "Sundar Industries",
                    images: ["plot1.jpg"],
                    description: "Prime commercial plot with excellent connectivity",
                    dateAdded: "2024-08-10",
                    lastModified: "2024-08-22",
                    brokerage: {
                        type: "percentage",
                        value: 1.5,
                        calculatedAmount: 180000
                    },
                    shareCount: 22,
                    shareUrl: "https://socialhomes.com/share/property/3"
                },
                {
                    id: 4,
                    title: "2BHK in HSR Layout",
                    type: "Apartment",
                    purpose: "Rent",
                    price: 28000,
                    area: 1100,
                    location: "HSR Layout, Bengaluru",
                    bedrooms: 2,
                    bathrooms: 2,
                    amenities: ["Lift", "Parking", "Water Supply"],
                    status: "Occupied",
                    owner: "Meera Nair",
                    images: ["apt1.jpg"],
                    description: "Well-maintained 2BHK apartment in HSR Layout",
                    dateAdded: "2024-07-25",
                    lastModified: "2024-08-20",
                    brokerage: {
                        type: "percentage",
                        value: 3,
                        calculatedAmount: 25200
                    },
                    shareCount: 12,
                    shareUrl: "https://socialhomes.com/share/property/4"
                },
                {
                    id: 5,
                    title: "Villa in Sarjapur Road",
                    type: "Villa",
                    purpose: "Sale",
                    price: 15000000,
                    area: 3500,
                    location: "Sarjapur Road, Bengaluru",
                    bedrooms: 4,
                    bathrooms: 4,
                    amenities: ["Swimming Pool", "Garden", "Parking", "Club House"],
                    status: "Available",
                    owner: "Venkat Reddy",
                    images: ["villa1.jpg"],
                    description: "Luxurious villa with premium amenities",
                    dateAdded: "2024-08-18",
                    lastModified: "2024-08-24",
                    brokerage: {
                        type: "percentage",
                        value: 2.5,
                        calculatedAmount: 375000
                    },
                    shareCount: 28,
                    shareUrl: "https://socialhomes.com/share/property/5"
                },
                {
                    id: 6,
                    title: "Office Space in Bannerghatta Road",
                    type: "Commercial",
                    purpose: "Rent",
                    price: 85000,
                    area: 2500,
                    location: "Bannerghatta Road, Bengaluru",
                    amenities: ["Parking", "Lift", "Power Backup", "Security"],
                    status: "Available",
                    owner: "Tech Park Ventures",
                    images: ["office1.jpg"],
                    description: "Modern office space with excellent connectivity",
                    dateAdded: "2024-08-12",
                    lastModified: "2024-08-21",
                    brokerage: {
                        type: "fixed",
                        value: 75000,
                        calculatedAmount: 75000
                    },
                    shareCount: 18,
                    shareUrl: "https://socialhomes.com/share/property/6"
                }
            ],
            clients: [
                {
                    id: 1,
                    name: "Amit Patel",
                    email: "amit.patel@email.com",
                    phone: "9876543210",
                    requirements: "3BHK Apartment for purchase",
                    budget: "8000000-10000000",
                    preferredLocations: ["Whitefield", "HSR Layout"],
                    status: "Hot",
                    source: "Website",
                    lastContact: "2024-08-24",
                    notes: "Looking for ready-to-move property"
                },
                {
                    id: 2,
                    name: "Sneha Iyer",
                    email: "sneha.iyer@email.com",
                    phone: "9876543211",
                    requirements: "2BHK for rent",
                    budget: "25000-30000",
                    preferredLocations: ["Koramangala", "Indiranagar"],
                    status: "Warm",
                    source: "Referral",
                    lastContact: "2024-08-23",
                    notes: "Prefers furnished property"
                },
                {
                    id: 3,
                    name: "Rahul Singh",
                    email: "rahul.singh@email.com",
                    phone: "9876543212",
                    requirements: "Commercial space for office",
                    budget: "50000-70000",
                    preferredLocations: ["Electronic City", "Whitefield"],
                    status: "Cold",
                    source: "Walk-in",
                    lastContact: "2024-08-20",
                    notes: "IT company looking for 3000 sq ft space"
                },
                {
                    id: 4,
                    name: "Kavitha Reddy",
                    email: "kavitha.reddy@email.com",
                    phone: "9876543213",
                    requirements: "Villa for purchase",
                    budget: "12000000-18000000",
                    preferredLocations: ["Sarjapur", "Whitefield"],
                    status: "Hot",
                    source: "Referral",
                    lastContact: "2024-08-25",
                    notes: "Looking for villa with swimming pool"
                }
            ],
            owners: [
                {
                    id: 1,
                    name: "Rajesh Kumar",
                    email: "rajesh.kumar@email.com",
                    phone: "9876543220",
                    properties: [1],
                    paymentStatus: "Up to date",
                    totalProperties: 1,
                    monthlyIncome: 0,
                    joinDate: "2024-01-15"
                },
                {
                    id: 2,
                    name: "Priya Sharma",
                    email: "priya.sharma@email.com",
                    phone: "9876543221",
                    properties: [2],
                    paymentStatus: "Up to date",
                    totalProperties: 1,
                    monthlyIncome: 45000,
                    joinDate: "2024-02-20"
                },
                {
                    id: 3,
                    name: "Sundar Industries",
                    email: "info@sundarind.com",
                    phone: "9876543222",
                    properties: [3],
                    paymentStatus: "Pending",
                    totalProperties: 1,
                    monthlyIncome: 0,
                    joinDate: "2024-03-10"
                },
                {
                    id: 4,
                    name: "Venkat Reddy",
                    email: "venkat.reddy@email.com",
                    phone: "9876543223",
                    properties: [5],
                    paymentStatus: "Up to date",
                    totalProperties: 1,
                    monthlyIncome: 0,
                    joinDate: "2024-04-05"
                }
            ],
            deals: [
                {
                    id: 1,
                    clientName: "Amit Patel",
                    propertyTitle: "Luxury 3BHK in Whitefield",
                    dealValue: 8500000,
                    status: "Negotiation",
                    startDate: "2024-08-20",
                    expectedCloseDate: "2024-09-15",
                    commission: 170000,
                    notes: "Client interested, price negotiation ongoing"
                },
                {
                    id: 2,
                    clientName: "Sneha Iyer",
                    propertyTitle: "2BHK in HSR Layout",
                    dealValue: 28000,
                    status: "Agreement",
                    startDate: "2024-08-22",
                    expectedCloseDate: "2024-09-01",
                    commission: 25200,
                    notes: "Lease agreement being prepared"
                },
                {
                    id: 3,
                    clientName: "Rahul Singh",
                    propertyTitle: "Commercial Plot in Electronic City",
                    dealValue: 12000000,
                    status: "Inquiry",
                    startDate: "2024-08-24",
                    expectedCloseDate: "2024-10-30",
                    commission: 180000,
                    notes: "Initial inquiry received"
                },
                {
                    id: 4,
                    clientName: "Kavitha Reddy",
                    propertyTitle: "Villa in Sarjapur Road",
                    dealValue: 15000000,
                    status: "Viewing",
                    startDate: "2024-08-25",
                    expectedCloseDate: "2024-10-15",
                    commission: 375000,
                    notes: "Property viewing scheduled"
                }
            ],
            tasks: [
                {
                    id: 1,
                    title: "Follow up with Amit Patel",
                    dueDate: "2024-08-26",
                    priority: "High",
                    status: "Pending",
                    type: "Follow-up"
                },
                {
                    id: 2,
                    title: "Property inspection for Villa in Sarjapur",
                    dueDate: "2024-08-27",
                    priority: "Medium",
                    status: "Pending",
                    type: "Inspection"
                },
                {
                    id: 3,
                    title: "Prepare lease agreement",
                    dueDate: "2024-08-28",
                    priority: "High",
                    status: "In Progress",
                    type: "Documentation"
                },
                {
                    id: 4,
                    title: "Update brokerage rates for new properties",
                    dueDate: "2024-08-29",
                    priority: "Medium",
                    status: "Pending",
                    type: "Administration"
                }
            ]
        };

        this.currentSection = 'dashboard';
        this.editingProperty = null;
        this.editingClient = null;
        this.currentShareProperty = null;
        this.propertyToDelete = null;

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateDashboardMetrics();
        this.renderDashboard();
        this.renderProperties();
        this.renderClients();
        this.renderOwners();
        this.renderDeals();
        this.renderReports();
    }

    setupEventListeners() {
        // Use event delegation for better reliability
        document.addEventListener('click', (e) => {
            // Navigation clicks
            const navItem = e.target.closest('.nav-item');
            if (navItem && navItem.dataset.section) {
                e.preventDefault();
                this.switchSection(navItem.dataset.section);
                return;
            }

            // Property action buttons
            const editBtn = e.target.closest('.action-btn.edit');
            if (editBtn) {
                e.preventDefault();
                e.stopPropagation();
                const propertyId = parseInt(editBtn.dataset.propertyId);
                this.editProperty(propertyId);
                return;
            }

            const deleteBtn = e.target.closest('.action-btn.delete');
            if (deleteBtn) {
                e.preventDefault();
                e.stopPropagation();
                const propertyId = parseInt(deleteBtn.dataset.propertyId);
                this.confirmDeleteProperty(propertyId);
                return;
            }

            const shareBtn = e.target.closest('.action-btn.share');
            if (shareBtn) {
                e.preventDefault();
                e.stopPropagation();
                const propertyId = parseInt(shareBtn.dataset.propertyId);
                this.openShareModal(propertyId);
                return;
            }

            // Share buttons
            if (e.target.id === 'shareWhatsApp' || e.target.closest('#shareWhatsApp')) {
                e.preventDefault();
                this.shareViaWhatsApp();
                return;
            }

            if (e.target.id === 'shareEmail' || e.target.closest('#shareEmail')) {
                e.preventDefault();
                this.shareViaEmail();
                return;
            }

            if (e.target.id === 'copyLink' || e.target.closest('#copyLink')) {
                e.preventDefault();
                this.copyShareLink();
                return;
            }

            // Delete confirmation
            if (e.target.id === 'confirmDelete') {
                e.preventDefault();
                this.deleteProperty();
                return;
            }

            if (e.target.id === 'cancelDelete') {
                e.preventDefault();
                this.closeDeleteModal();
                return;
            }

            // Button clicks
            if (e.target.id === 'addPropertyBtn' || e.target.closest('#addPropertyBtn')) {
                e.preventDefault();
                this.openPropertyModal();
                return;
            }

            if (e.target.id === 'addClientBtn' || e.target.closest('#addClientBtn')) {
                e.preventDefault();
                this.openClientModal();
                return;
            }

            // Modal close clicks
            if (e.target.id === 'closePropertyModal' || e.target.id === 'cancelProperty') {
                this.closePropertyModal();
                return;
            }

            if (e.target.id === 'closeClientModal' || e.target.id === 'cancelClient') {
                this.closeClientModal();
                return;
            }

            if (e.target.id === 'closeShareModal') {
                this.closeShareModal();
                return;
            }

            if (e.target.id === 'closeDeleteModal') {
                this.closeDeleteModal();
                return;
            }

            // Property card clicks (only if not clicking action buttons)
            const propertyCard = e.target.closest('.property-card');
            if (propertyCard && !e.target.closest('.property-actions')) {
                const propertyId = parseInt(propertyCard.dataset.propertyId);
                this.showPropertyDetails(propertyId);
                return;
            }

            // Modal backdrop clicks
            if (e.target.classList.contains('modal')) {
                e.target.classList.add('hidden');
                return;
            }

            // Sidebar toggles
            if (e.target.id === 'sidebarToggle' || e.target.id === 'mobileSidebarToggle' || e.target.closest('#sidebarToggle') || e.target.closest('#mobileSidebarToggle')) {
                this.toggleSidebar();
                return;
            }
        });

        // Form submissions
        document.addEventListener('submit', (e) => {
            if (e.target.id === 'propertyForm') {
                e.preventDefault();
                this.handlePropertySubmit(e);
                return;
            }

            if (e.target.id === 'clientForm') {
                e.preventDefault();
                this.handleClientSubmit(e);
                return;
            }
        });

        // Filter changes
        document.addEventListener('change', (e) => {
            if (e.target.id === 'propertyTypeFilter' || e.target.id === 'propertyPurposeFilter' || e.target.id === 'propertyStatusFilter') {
                this.filterProperties();
                return;
            }

            if (e.target.id === 'clientStatusFilter') {
                this.filterClients();
                return;
            }
        });

        // Search inputs
        document.addEventListener('input', (e) => {
            if (e.target.id === 'clientSearch') {
                this.searchClients();
                return;
            }

            if (e.target.id === 'globalSearch') {
                this.handleGlobalSearch(e);
                return;
            }
        });
    }

    // Enhanced property rendering with action buttons
    renderProperties() {
        const propertiesGrid = document.getElementById('propertiesGrid');
        const propertiesCount = document.getElementById('propertiesCount');
        
        if (propertiesCount) {
            propertiesCount.textContent = `${this.data.properties.length} properties`;
        }
        
        if (!propertiesGrid) return;
        
        propertiesGrid.innerHTML = this.data.properties.map(property => `
            <div class="property-card" data-property-id="${property.id}">
                <div class="property-actions">
                    <button class="action-btn edit" title="Edit Property" data-property-id="${property.id}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                    </button>
                    <button class="action-btn delete" title="Delete Property" data-property-id="${property.id}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <polyline points="3,6 5,6 21,6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                    </button>
                    <button class="action-btn share" title="Share Property" data-property-id="${property.id}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <circle cx="18" cy="5" r="3"></circle>
                            <circle cx="6" cy="12" r="3"></circle>
                            <circle cx="18" cy="19" r="3"></circle>
                            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                        </svg>
                    </button>
                </div>
                <div class="property-image">
                    <span>Property Image</span>
                </div>
                <div class="property-content">
                    <h3 class="property-title">${property.title}</h3>
                    <div class="property-price">${this.formatCurrency(property.price)}</div>
                    <div class="property-details">
                        <span>${property.area} sq ft</span>
                        ${property.bedrooms ? `<span>${property.bedrooms} BHK</span>` : ''}
                        <span>${property.type}</span>
                    </div>
                    <div class="property-location">${property.location}</div>
                    <span class="property-status ${property.status.toLowerCase()}">${property.status}</span>
                    <div class="property-footer">
                        <div class="commission-info">Commission: ${this.formatCurrency(property.brokerage.calculatedAmount)}</div>
                        <div class="share-count">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
                                <polyline points="16,6 12,2 8,6"></polyline>
                                <line x1="12" y1="2" x2="12" y2="15"></line>
                            </svg>
                            ${property.shareCount}
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Property management methods
    editProperty(propertyId) {
        const property = this.data.properties.find(p => p.id === propertyId);
        if (property) {
            this.openPropertyModal(property);
        }
    }

    confirmDeleteProperty(propertyId) {
        const property = this.data.properties.find(p => p.id === propertyId);
        if (property) {
            this.propertyToDelete = property;
            this.openDeleteModal(property);
        }
    }

    deleteProperty() {
        if (this.propertyToDelete) {
            const index = this.data.properties.findIndex(p => p.id === this.propertyToDelete.id);
            if (index !== -1) {
                this.data.properties.splice(index, 1);
                this.renderProperties();
                this.updateDashboardMetrics();
                this.showNotification('Property deleted successfully', 'success');
                this.closeDeleteModal();
            }
        }
    }

    openDeleteModal(property) {
        const modal = document.getElementById('deleteModal');
        const propertyInfo = document.getElementById('deletePropertyInfo');
        
        if (modal && propertyInfo) {
            propertyInfo.innerHTML = `
                <h4>${property.title}</h4>
                <p><strong>Type:</strong> ${property.type}</p>
                <p><strong>Location:</strong> ${property.location}</p>
                <p><strong>Price:</strong> ${this.formatCurrency(property.price)}</p>
            `;
            modal.classList.remove('hidden');
        }
    }

    closeDeleteModal() {
        const modal = document.getElementById('deleteModal');
        if (modal) {
            modal.classList.add('hidden');
        }
        this.propertyToDelete = null;
    }

    // Share functionality
    openShareModal(propertyId) {
        const property = this.data.properties.find(p => p.id === propertyId);
        if (property) {
            this.currentShareProperty = property;
            this.renderSharePreview(property);
            const modal = document.getElementById('shareModal');
            if (modal) {
                modal.classList.remove('hidden');
            }
            // Increment share count
            property.shareCount += 1;
            this.renderProperties();
        }
    }

    closeShareModal() {
        const modal = document.getElementById('shareModal');
        if (modal) {
            modal.classList.add('hidden');
        }
        this.currentShareProperty = null;
    }

    renderSharePreview(property) {
        const preview = document.getElementById('sharePreview');
        if (preview) {
            const bedroomInfo = property.bedrooms ? `${property.bedrooms} BHK ` : '';
            const summary = `${bedroomInfo}${property.type} for ${property.purpose} in ${property.location}. 
                            ${property.area} sq ft. Price: ${this.formatCurrency(property.price)}. 
                            ${property.description}`;
            
            preview.innerHTML = `
                <h4>${property.title}</h4>
                <p class="property-summary">${summary}</p>
                <p><strong>Contact:</strong> SocialHomes - +91 80 1234 5678</p>
            `;
        }
    }

    shareViaWhatsApp() {
        if (this.currentShareProperty) {
            const property = this.currentShareProperty;
            const bedroomInfo = property.bedrooms ? `${property.bedrooms} BHK ` : '';
            const message = `🏠 *${property.title}*\n\n` +
                          `📍 ${property.location}\n` +
                          `🏢 ${bedroomInfo}${property.type} for ${property.purpose}\n` +
                          `📐 ${property.area} sq ft\n` +
                          `💰 ${this.formatCurrency(property.price)}\n\n` +
                          `${property.description}\n\n` +
                          `📞 Contact SocialHomes: +91 80 1234 5678\n` +
                          `🔗 ${property.shareUrl}`;
            
            window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
            this.showNotification('Opening WhatsApp...', 'success');
        }
    }

    shareViaEmail() {
        if (this.currentShareProperty) {
            const property = this.currentShareProperty;
            const bedroomInfo = property.bedrooms ? `${property.bedrooms} BHK ` : '';
            const subject = `Property: ${property.title}`;
            const body = `Dear Friend,\n\n` +
                        `I wanted to share this property with you:\n\n` +
                        `Property: ${property.title}\n` +
                        `Location: ${property.location}\n` +
                        `Type: ${bedroomInfo}${property.type} for ${property.purpose}\n` +
                        `Area: ${property.area} sq ft\n` +
                        `Price: ${this.formatCurrency(property.price)}\n\n` +
                        `${property.description}\n\n` +
                        `For more details, please contact:\n` +
                        `SocialHomes\n` +
                        `Phone: +91 80 1234 5678\n` +
                        `Link: ${property.shareUrl}\n\n` +
                        `Best regards`;
            
            window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
            this.showNotification('Opening email client...', 'success');
        }
    }

    copyShareLink() {
        if (this.currentShareProperty) {
            const shareUrl = this.currentShareProperty.shareUrl;
            navigator.clipboard.writeText(shareUrl).then(() => {
                this.showNotification('Link copied to clipboard!', 'success');
            }).catch(() => {
                // Fallback for older browsers
                const textArea = document.createElement('textarea');
                textArea.value = shareUrl;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                this.showNotification('Link copied to clipboard!', 'success');
            });
        }
    }

    // Enhanced dashboard metrics
    updateDashboardMetrics() {
        const totalProperties = this.data.properties.length;
        const activeLeads = this.data.clients.filter(c => c.status === 'Hot' || c.status === 'Warm').length;
        const totalCommission = this.calculateTotalCommission();
        const totalShares = this.calculateTotalShares();

        const totalPropertiesEl = document.getElementById('totalProperties');
        const activeLeadsEl = document.getElementById('activeLeads');
        const totalCommissionEl = document.getElementById('totalCommission');
        const totalSharesEl = document.getElementById('totalShares');

        if (totalPropertiesEl) totalPropertiesEl.textContent = totalProperties;
        if (activeLeadsEl) activeLeadsEl.textContent = activeLeads;
        if (totalCommissionEl) totalCommissionEl.textContent = this.formatCurrency(totalCommission);
        if (totalSharesEl) totalSharesEl.textContent = totalShares;
    }

    calculateTotalCommission() {
        return this.data.properties.reduce((total, property) => {
            return total + (property.brokerage?.calculatedAmount || 0);
        }, 0);
    }

    calculateTotalShares() {
        return this.data.properties.reduce((total, property) => {
            return total + (property.shareCount || 0);
        }, 0);
    }

    // Enhanced property form handling
    handlePropertySubmit(e) {
        e.preventDefault();
        
        const price = parseFloat(document.getElementById('propertyPrice')?.value) || 0;
        const brokerageType = document.getElementById('brokerageType')?.value;
        const brokerageValue = parseFloat(document.getElementById('brokerageValue')?.value) || 0;
        
        let calculatedCommission = 0;
        if (brokerageType === 'percentage') {
            calculatedCommission = (price * brokerageValue) / 100;
        } else {
            calculatedCommission = brokerageValue;
        }
        
        const formData = {
            title: document.getElementById('propertyTitle')?.value || '',
            type: document.getElementById('propertyType')?.value || '',
            purpose: document.getElementById('propertyPurpose')?.value || '',
            price: price,
            area: parseInt(document.getElementById('propertyArea')?.value || 0),
            location: document.getElementById('propertyLocation')?.value || '',
            bedrooms: parseInt(document.getElementById('propertyBedrooms')?.value) || null,
            bathrooms: parseInt(document.getElementById('propertyBathrooms')?.value) || null,
            owner: document.getElementById('propertyOwner')?.value || '',
            status: document.getElementById('propertyStatus')?.value || 'Available',
            amenities: (document.getElementById('propertyAmenities')?.value || '').split(',').map(a => a.trim()).filter(a => a),
            description: document.getElementById('propertyDescription')?.value || '',
            brokerage: {
                type: brokerageType,
                value: brokerageValue,
                calculatedAmount: calculatedCommission
            },
            lastModified: new Date().toISOString().split('T')[0]
        };

        if (this.editingProperty) {
            // Update existing property
            const index = this.data.properties.findIndex(p => p.id === this.editingProperty.id);
            if (index !== -1) {
                this.data.properties[index] = { 
                    ...this.editingProperty, 
                    ...formData
                };
                this.showNotification('Property updated successfully!', 'success');
            }
        } else {
            // Add new property
            const newProperty = {
                id: this.getNextId(this.data.properties),
                ...formData,
                images: [],
                dateAdded: new Date().toISOString().split('T')[0],
                shareCount: 0,
                shareUrl: `https://socialhomes.com/share/property/${this.getNextId(this.data.properties)}`
            };
            this.data.properties.push(newProperty);
            this.showNotification('Property added successfully!', 'success');
        }

        this.renderProperties();
        this.updateDashboardMetrics();
        this.closePropertyModal();
    }

    // Reports rendering
    renderReports() {
        this.renderCommissionStats();
        this.renderSharingStats();
    }

    renderCommissionStats() {
        const container = document.getElementById('commissionStats');
        if (!container) return;

        const totalCommission = this.calculateTotalCommission();
        const avgCommission = totalCommission / this.data.properties.length;
        const highestCommission = Math.max(...this.data.properties.map(p => p.brokerage?.calculatedAmount || 0));
        const totalDealsCommission = this.data.deals.reduce((sum, deal) => sum + deal.commission, 0);

        container.innerHTML = `
            <div class="stat-row">
                <span class="label">Total Commission Potential</span>
                <span class="value">${this.formatCurrency(totalCommission)}</span>
            </div>
            <div class="stat-row">
                <span class="label">Average Commission per Property</span>
                <span class="value">${this.formatCurrency(avgCommission)}</span>
            </div>
            <div class="stat-row">
                <span class="label">Highest Commission Property</span>
                <span class="value">${this.formatCurrency(highestCommission)}</span>
            </div>
            <div class="stat-row">
                <span class="label">Active Deals Commission</span>
                <span class="value">${this.formatCurrency(totalDealsCommission)}</span>
            </div>
        `;
    }

    renderSharingStats() {
        const container = document.getElementById('sharingStats');
        if (!container) return;

        const totalShares = this.calculateTotalShares();
        const avgShares = totalShares / this.data.properties.length;
        const mostShared = this.data.properties.reduce((max, p) => p.shareCount > max.shareCount ? p : max, this.data.properties[0]);
        const propertiesShared = this.data.properties.filter(p => p.shareCount > 0).length;

        container.innerHTML = `
            <div class="stat-row">
                <span class="label">Total Shares</span>
                <span class="value">${totalShares}</span>
            </div>
            <div class="stat-row">
                <span class="label">Average Shares per Property</span>
                <span class="value">${avgShares.toFixed(1)}</span>
            </div>
            <div class="stat-row">
                <span class="label">Most Shared Property</span>
                <span class="value">${mostShared?.title} (${mostShared?.shareCount})</span>
            </div>
            <div class="stat-row">
                <span class="label">Properties with Shares</span>
                <span class="value">${propertiesShared} of ${this.data.properties.length}</span>
            </div>
        `;
    }

    // Notification system
    showNotification(message, type = 'success') {
        const toast = document.getElementById('toast');
        const toastContent = document.getElementById('toastContent');
        
        if (toast && toastContent) {
            toastContent.textContent = message;
            toast.className = `toast ${type}`;
            toast.classList.remove('hidden');
            
            setTimeout(() => {
                toast.classList.add('hidden');
            }, 3000);
        }
    }

    // Existing methods (navigation, client management, etc.)
    switchSection(section) {
        console.log('Switching to section:', section);
        
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
        const navItem = document.querySelector(`[data-section="${section}"]`);
        if (navItem) {
            navItem.classList.add('active');
        }

        // Update sections
        document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
        const sectionElement = document.getElementById(`${section}-section`);
        if (sectionElement) {
            sectionElement.classList.add('active');
        } else {
            console.warn(`Section element not found: ${section}-section`);
        }

        // Update page title
        const titles = {
            dashboard: 'Dashboard',
            properties: 'Properties',
            clients: 'Clients',
            owners: 'Owners',
            deals: 'Deals',
            reports: 'Reports'
        };
        const pageTitle = document.getElementById('pageTitle');
        if (pageTitle) {
            pageTitle.textContent = titles[section] || 'Dashboard';
        }

        this.currentSection = section;
        
        // Re-render current section data
        switch(section) {
            case 'properties':
                this.renderProperties();
                break;
            case 'clients':
                this.renderClients();
                break;
            case 'owners':
                this.renderOwners();
                break;
            case 'deals':
                this.renderDeals();
                break;
            case 'dashboard':
                this.renderDashboard();
                this.updateDashboardMetrics();
                break;
            case 'reports':
                this.renderReports();
                break;
        }
    }

    toggleSidebar() {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
            sidebar.classList.toggle('active');
        }
    }

    calculateMonthlyRevenue() {
        return this.data.owners.reduce((total, owner) => total + owner.monthlyIncome, 0);
    }

    renderDashboard() {
        this.renderRecentActivities();
        this.renderUpcomingTasks();
    }

    renderRecentActivities() {
        const activitiesContainer = document.getElementById('recentActivities');
        if (!activitiesContainer) return;
        
        const activities = [
            { title: 'New property added: Villa in Sarjapur Road', time: '2 hours ago' },
            { title: 'Client Amit Patel showed interest in Whitefield property', time: '5 hours ago' },
            { title: 'Property shared via WhatsApp: Commercial Plot', time: '6 hours ago' },
            { title: 'Deal closed: 2BHK in HSR Layout', time: '1 day ago' },
            { title: 'New client registered: Kavitha Reddy', time: '2 days ago' }
        ];

        activitiesContainer.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <h4>${activity.title}</h4>
                <div class="activity-time">${activity.time}</div>
            </div>
        `).join('');
    }

    renderUpcomingTasks() {
        const tasksContainer = document.getElementById('upcomingTasks');
        if (!tasksContainer) return;
        
        tasksContainer.innerHTML = this.data.tasks.map(task => `
            <div class="task-item">
                <div>
                    <h4>${task.title}</h4>
                    <div class="task-due">Due: ${this.formatDate(task.dueDate)}</div>
                </div>
                <span class="task-priority ${task.priority.toLowerCase()}">${task.priority}</span>
            </div>
        `).join('');
    }

    filterProperties() {
        const typeFilter = document.getElementById('propertyTypeFilter');
        const purposeFilter = document.getElementById('propertyPurposeFilter');
        const statusFilter = document.getElementById('propertyStatusFilter');

        if (!typeFilter || !purposeFilter || !statusFilter) return;

        const typeValue = typeFilter.value;
        const purposeValue = purposeFilter.value;
        const statusValue = statusFilter.value;

        let filtered = this.data.properties;

        if (typeValue) {
            filtered = filtered.filter(p => p.type === typeValue);
        }
        if (purposeValue) {
            filtered = filtered.filter(p => p.purpose === purposeValue);
        }
        if (statusValue) {
            filtered = filtered.filter(p => p.status === statusValue);
        }

        this.renderFilteredProperties(filtered);
    }

    renderFilteredProperties(properties) {
        const propertiesGrid = document.getElementById('propertiesGrid');
        const propertiesCount = document.getElementById('propertiesCount');
        
        if (propertiesCount) {
            propertiesCount.textContent = `${properties.length} properties`;
        }
        
        if (!propertiesGrid) return;
        
        propertiesGrid.innerHTML = properties.map(property => `
            <div class="property-card" data-property-id="${property.id}">
                <div class="property-actions">
                    <button class="action-btn edit" title="Edit Property" data-property-id="${property.id}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                    </button>
                    <button class="action-btn delete" title="Delete Property" data-property-id="${property.id}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <polyline points="3,6 5,6 21,6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2 2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                    </button>
                    <button class="action-btn share" title="Share Property" data-property-id="${property.id}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <circle cx="18" cy="5" r="3"></circle>
                            <circle cx="6" cy="12" r="3"></circle>
                            <circle cx="18" cy="19" r="3"></circle>
                            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                        </svg>
                    </button>
                </div>
                <div class="property-image">
                    <span>Property Image</span>
                </div>
                <div class="property-content">
                    <h3 class="property-title">${property.title}</h3>
                    <div class="property-price">${this.formatCurrency(property.price)}</div>
                    <div class="property-details">
                        <span>${property.area} sq ft</span>
                        ${property.bedrooms ? `<span>${property.bedrooms} BHK</span>` : ''}
                        <span>${property.type}</span>
                    </div>
                    <div class="property-location">${property.location}</div>
                    <span class="property-status ${property.status.toLowerCase()}">${property.status}</span>
                    <div class="property-footer">
                        <div class="commission-info">Commission: ${this.formatCurrency(property.brokerage.calculatedAmount)}</div>
                        <div class="share-count">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
                                <polyline points="16,6 12,2 8,6"></polyline>
                                <line x1="12" y1="2" x2="12" y2="15"></line>
                            </svg>
                            ${property.shareCount}
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderClients() {
        const clientsTable = document.getElementById('clientsTable');
        const clientsCount = document.getElementById('clientsCount');
        
        if (clientsCount) {
            clientsCount.textContent = `${this.data.clients.length} clients`;
        }
        
        if (!clientsTable) return;
        
        clientsTable.innerHTML = `
            <div class="table-responsive">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Contact</th>
                            <th>Requirements</th>
                            <th>Budget</th>
                            <th>Status</th>
                            <th>Last Contact</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.data.clients.map(client => `
                            <tr data-client-id="${client.id}">
                                <td>
                                    <strong>${client.name}</strong><br>
                                    <small>${client.email}</small>
                                </td>
                                <td>${client.phone}</td>
                                <td>${client.requirements}</td>
                                <td>₹${client.budget}</td>
                                <td><span class="client-status ${client.status.toLowerCase()}">${client.status}</span></td>
                                <td>${this.formatDate(client.lastContact)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    filterClients() {
        const statusFilter = document.getElementById('clientStatusFilter');
        if (!statusFilter) return;

        const statusValue = statusFilter.value;
        let filtered = this.data.clients;

        if (statusValue) {
            filtered = filtered.filter(c => c.status === statusValue);
        }

        this.renderFilteredClients(filtered);
    }

    searchClients() {
        const clientSearch = document.getElementById('clientSearch');
        if (!clientSearch) return;

        const searchTerm = clientSearch.value.toLowerCase();
        const filtered = this.data.clients.filter(client => 
            client.name.toLowerCase().includes(searchTerm) ||
            client.email.toLowerCase().includes(searchTerm) ||
            client.phone.includes(searchTerm)
        );

        this.renderFilteredClients(filtered);
    }

    renderFilteredClients(clients) {
        const clientsTable = document.getElementById('clientsTable');
        const clientsCount = document.getElementById('clientsCount');
        
        if (clientsCount) {
            clientsCount.textContent = `${clients.length} clients`;
        }
        
        if (!clientsTable) return;
        
        clientsTable.innerHTML = `
            <div class="table-responsive">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Contact</th>
                            <th>Requirements</th>
                            <th>Budget</th>
                            <th>Status</th>
                            <th>Last Contact</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${clients.map(client => `
                            <tr data-client-id="${client.id}">
                                <td>
                                    <strong>${client.name}</strong><br>
                                    <small>${client.email}</small>
                                </td>
                                <td>${client.phone}</td>
                                <td>${client.requirements}</td>
                                <td>₹${client.budget}</td>
                                <td><span class="client-status ${client.status.toLowerCase()}">${client.status}</span></td>
                                <td>${this.formatDate(client.lastContact)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    renderOwners() {
        const ownersGrid = document.getElementById('ownersGrid');
        const ownersCount = document.getElementById('ownersCount');
        
        if (ownersCount) {
            ownersCount.textContent = `${this.data.owners.length} owners`;
        }
        
        if (!ownersGrid) return;
        
        ownersGrid.innerHTML = this.data.owners.map(owner => `
            <div class="owner-card">
                <div class="owner-header">
                    <div>
                        <h3 class="owner-name">${owner.name}</h3>
                        <div class="owner-contact">${owner.email}</div>
                        <div class="owner-contact">${owner.phone}</div>
                    </div>
                    <span class="payment-status ${owner.paymentStatus.toLowerCase().replace(' ', '-')}">${owner.paymentStatus}</span>
                </div>
                <div class="owner-stats">
                    <div class="owner-stat">
                        <div class="stat-value">${owner.totalProperties}</div>
                        <div class="stat-label">Properties</div>
                    </div>
                    <div class="owner-stat">
                        <div class="stat-value">${this.formatCurrency(owner.monthlyIncome)}</div>
                        <div class="stat-label">Monthly Income</div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderDeals() {
        const dealsCount = document.getElementById('dealsCount');
        if (dealsCount) {
            dealsCount.textContent = `${this.data.deals.length} active deals`;
        }

        const dealsByStatus = this.groupDealsByStatus();
        
        // Render each pipeline column
        Object.entries(dealsByStatus).forEach(([status, deals]) => {
            const columnId = status.toLowerCase() + 'Deals';
            const countId = status.toLowerCase() + 'Count';
            
            const column = document.getElementById(columnId);
            const count = document.getElementById(countId);
            
            if (column && count) {
                count.textContent = deals.length;
                column.innerHTML = deals.map(deal => `
                    <div class="deal-card" data-deal-id="${deal.id}">
                        <h4 class="deal-title">${deal.propertyTitle}</h4>
                        <div class="deal-client">${deal.clientName}</div>
                        <div class="deal-value">${this.formatCurrency(deal.dealValue)}</div>
                        <div class="deal-date">Expected: ${this.formatDate(deal.expectedCloseDate)}</div>
                    </div>
                `).join('');
            }
        });
    }

    groupDealsByStatus() {
        const grouped = {
            Inquiry: [],
            Viewing: [],
            Negotiation: [],
            Agreement: [],
            Closed: []
        };

        this.data.deals.forEach(deal => {
            if (grouped[deal.status]) {
                grouped[deal.status].push(deal);
            }
        });

        return grouped;
    }

    // Modal functions
    openPropertyModal(property = null) {
        const modal = document.getElementById('propertyModal');
        const title = document.getElementById('propertyModalTitle');
        
        if (!modal || !title) return;
        
        if (property) {
            title.textContent = 'Edit Property';
            this.editingProperty = property;
            this.fillPropertyForm(property);
        } else {
            title.textContent = 'Add Property';
            this.editingProperty = null;
            this.clearPropertyForm();
        }
        
        modal.classList.remove('hidden');
    }

    closePropertyModal() {
        const modal = document.getElementById('propertyModal');
        if (modal) {
            modal.classList.add('hidden');
        }
        this.editingProperty = null;
        this.clearPropertyForm();
    }

    fillPropertyForm(property) {
        const fields = {
            'propertyTitle': property.title,
            'propertyType': property.type,
            'propertyPurpose': property.purpose,
            'propertyPrice': property.price,
            'propertyArea': property.area,
            'propertyLocation': property.location,
            'propertyBedrooms': property.bedrooms || '',
            'propertyBathrooms': property.bathrooms || '',
            'propertyOwner': property.owner,
            'propertyStatus': property.status,
            'propertyAmenities': property.amenities.join(', '),
            'propertyDescription': property.description,
            'brokerageType': property.brokerage?.type || 'percentage',
            'brokerageValue': property.brokerage?.value || 2
        };

        Object.entries(fields).forEach(([fieldId, value]) => {
            const field = document.getElementById(fieldId);
            if (field) {
                field.value = value;
            }
        });

        // Trigger brokerage field update
        if (window.toggleBrokerageFields) {
            window.toggleBrokerageFields();
        }
        if (window.calculateCommission) {
            window.calculateCommission();
        }
    }

    clearPropertyForm() {
        const form = document.getElementById('propertyForm');
        if (form) {
            form.reset();
        }
        // Reset to default values
        const brokerageType = document.getElementById('brokerageType');
        const brokerageValue = document.getElementById('brokerageValue');
        if (brokerageType) brokerageType.value = 'percentage';
        if (brokerageValue) brokerageValue.value = '2';
        
        const calculatedCommissionDiv = document.getElementById('calculatedCommission');
        if (calculatedCommissionDiv) {
            calculatedCommissionDiv.style.display = 'none';
        }
    }

    openClientModal(client = null) {
        const modal = document.getElementById('clientModal');
        const title = document.getElementById('clientModalTitle');
        
        if (!modal || !title) return;
        
        if (client) {
            title.textContent = 'Edit Client';
            this.editingClient = client;
            this.fillClientForm(client);
        } else {
            title.textContent = 'Add Client';
            this.editingClient = null;
            this.clearClientForm();
        }
        
        modal.classList.remove('hidden');
    }

    closeClientModal() {
        const modal = document.getElementById('clientModal');
        if (modal) {
            modal.classList.add('hidden');
        }
        this.editingClient = null;
        this.clearClientForm();
    }

    fillClientForm(client) {
        const fields = {
            'clientName': client.name,
            'clientEmail': client.email,
            'clientPhone': client.phone,
            'clientStatus': client.status,
            'clientBudget': client.budget,
            'clientSource': client.source,
            'clientRequirements': client.requirements,
            'clientLocations': client.preferredLocations.join(', '),
            'clientNotes': client.notes
        };

        Object.entries(fields).forEach(([fieldId, value]) => {
            const field = document.getElementById(fieldId);
            if (field) {
                field.value = value;
            }
        });
    }

    clearClientForm() {
        const form = document.getElementById('clientForm');
        if (form) {
            form.reset();
        }
    }

    handleClientSubmit(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('clientName')?.value || '',
            email: document.getElementById('clientEmail')?.value || '',
            phone: document.getElementById('clientPhone')?.value || '',
            status: document.getElementById('clientStatus')?.value || 'Warm',
            budget: document.getElementById('clientBudget')?.value || '',
            source: document.getElementById('clientSource')?.value || 'Website',
            requirements: document.getElementById('clientRequirements')?.value || '',
            preferredLocations: (document.getElementById('clientLocations')?.value || '').split(',').map(l => l.trim()).filter(l => l),
            notes: document.getElementById('clientNotes')?.value || '',
            lastContact: new Date().toISOString().split('T')[0]
        };

        if (this.editingClient) {
            // Update existing client
            const index = this.data.clients.findIndex(c => c.id === this.editingClient.id);
            if (index !== -1) {
                this.data.clients[index] = { ...this.editingClient, ...formData };
                this.showNotification('Client updated successfully!', 'success');
            }
        } else {
            // Add new client
            const newClient = {
                id: this.getNextId(this.data.clients),
                ...formData
            };
            this.data.clients.push(newClient);
            this.showNotification('Client added successfully!', 'success');
        }

        this.renderClients();
        this.updateDashboardMetrics();
        this.closeClientModal();
    }

    showPropertyDetails(propertyId) {
        const property = this.data.properties.find(p => p.id === propertyId);
        if (property) {
            this.openPropertyModal(property);
        }
    }

    handleGlobalSearch(e) {
        const searchTerm = e.target.value.toLowerCase();
        
        if (searchTerm.length < 2) return;

        // Search across properties, clients, and deals
        const results = {
            properties: this.data.properties.filter(p => 
                p.title.toLowerCase().includes(searchTerm) ||
                p.location.toLowerCase().includes(searchTerm) ||
                p.type.toLowerCase().includes(searchTerm)
            ),
            clients: this.data.clients.filter(c => 
                c.name.toLowerCase().includes(searchTerm) ||
                c.email.toLowerCase().includes(searchTerm)
            )
        };

        // For now, just log results - could show dropdown with results
        console.log('Search results:', results);
    }

    // Utility functions
    formatCurrency(amount) {
        if (amount >= 10000000) {
            return `₹${(amount / 10000000).toFixed(1)}Cr`;
        } else if (amount >= 100000) {
            return `₹${(amount / 100000).toFixed(1)}L`;
        } else {
            return `₹${amount.toLocaleString()}`;
        }
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    }

    getNextId(array) {
        return Math.max(...array.map(item => item.id)) + 1;
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new PropertyManagementSystem();
});