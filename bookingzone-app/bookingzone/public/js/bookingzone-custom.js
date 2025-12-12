/**
 * BookingZone Custom JavaScript
 * Enhances ERPNext with custom BookingZone functionality
 */

frappe.ready(() => {
    // Apply custom theme
    loadBookingZoneTheme();
    
    // Customize UI elements
    customizeNavbar();
    customizeSidebar();
    customizeHomePage();
    
    // Add custom shortcuts
    addBookingZoneShortcuts();
    
    // Initialize real-time features
    initializeRealTimeUpdates();
});

function loadBookingZoneTheme() {
    // Load custom CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/assets/bookingzone/css/bookingzone-theme.css';
    document.head.appendChild(link);
    
    console.log('🎨 BookingZone theme loaded');
}

function customizeNavbar() {
    // Replace navbar brand
    frappe.call({
        method: 'frappe.client.get_value',
        args: {
            doctype: 'System Settings',
            fieldname: ['app_name']
        },
        callback: (r) => {
            if (r.message) {
                document.title = 'BookingZone Admin';
            }
        }
    });
    
    // Add custom navbar items
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        // Add AI Assistant button
        const aiButton = `
            <li class="nav-item">
                <a class="nav-link" href="/ai-assistant.html" target="_blank">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5z"/>
                    </svg>
                    AI Assistant
                </a>
            </li>
        `;
        
        const navList = navbar.querySelector('.navbar-nav');
        if (navList) {
            navList.insertAdjacentHTML('beforeend', aiButton);
        }
    }
}

function customizeSidebar() {
    // Rename sidebar items to BookingZone terminology
    const sidebarMappings = {
        'Item': '🎮 Services',
        'Customer': '👥 Customers',
        'Sales Order': '📅 Bookings',
        'Sales Invoice': '💰 Invoices',
        'Payment Entry': '💳 Payments',
        'Company': '🏢 Venues'
    };
    
    setTimeout(() => {
        document.querySelectorAll('.sidebar-label, .standard-sidebar-item').forEach(item => {
            const text = item.textContent.trim();
            if (sidebarMappings[text]) {
                item.textContent = sidebarMappings[text];
            }
        });
    }, 1000);
}

function customizeHomePage() {
    // Add custom welcome message
    frappe.call({
        method: 'frappe.client.get_value',
        args: {
            doctype: 'User',
            filters: {'name': frappe.session.user},
            fieldname: ['full_name', 'first_name']
        },
        callback: (r) => {
            if (r.message) {
                const name = r.message.first_name || r.message.full_name;
                addWelcomeMessage(name);
            }
        }
    });
}

function addWelcomeMessage(name) {
    const welcomeHTML = `
        <div class="bookingzone-welcome" style="
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 24px;
            border-radius: 12px;
            margin-bottom: 24px;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
        ">
            <h2 style="margin: 0 0 8px 0; font-size: 28px;">
                Welcome back, ${name}! 👋
            </h2>
            <p style="margin: 0; opacity: 0.9; font-size: 16px;">
                🎮 BookingZone Admin Portal • Let's make today amazing!
            </p>
        </div>
    `;
    
    const mainSection = document.querySelector('.layout-main-section');
    if (mainSection) {
        mainSection.insertAdjacentHTML('afterbegin', welcomeHTML);
    }
}

function addBookingZoneShortcuts() {
    // Add custom shortcuts to home page
    const shortcuts = [
        {
            label: '📅 New Booking',
            icon: 'calendar',
            action: () => frappe.new_doc('Sales Order')
        },
        {
            label: '👥 New Customer',
            icon: 'user',
            action: () => frappe.new_doc('Customer')
        },
        {
            label: '🎮 New Service',
            icon: 'layers',
            action: () => frappe.new_doc('Item')
        },
        {
            label: '💰 New Invoice',
            icon: 'file-text',
            action: () => frappe.new_doc('Sales Invoice')
        },
        {
            label: '📊 Today\'s Bookings',
            icon: 'trending-up',
            action: () => frappe.set_route('List', 'Sales Order', {'delivery_date': frappe.datetime.get_today()})
        },
        {
            label: '💳 Pending Payments',
            icon: 'credit-card',
            action: () => frappe.set_route('List', 'Sales Invoice', {'status': 'Unpaid'})
        },
        {
            label: '🤖 AI Assistant',
            icon: 'zap',
            action: () => window.open('/ai-assistant.html', '_blank')
        },
        {
            label: '📈 Revenue Report',
            icon: 'bar-chart-2',
            action: () => frappe.set_route('query-report', 'Accounts Receivable')
        }
    ];
    
    // Add shortcuts to desktop
    setTimeout(() => {
        shortcuts.forEach(shortcut => {
            frappe.ui.add_system_user_todo(shortcut.label, shortcut.action);
        });
    }, 2000);
}

function initializeRealTimeUpdates() {
    // Subscribe to real-time booking updates
    frappe.realtime.on('booking_created', (data) => {
        frappe.show_alert({
            message: `🎉 New booking! ${data.customer_name} - ${data.total}`,
            indicator: 'green'
        }, 5);
    });
    
    frappe.realtime.on('payment_received', (data) => {
        frappe.show_alert({
            message: `💰 Payment received: $${data.amount}`,
            indicator: 'green'
        }, 5);
    });
}

// Custom form enhancements
frappe.ui.form.on('Sales Order', {
    refresh: function(frm) {
        // Rename to "Booking"
        frm.page.set_title_sub('Booking #' + frm.doc.name);
        
        // Add custom buttons
        if (frm.doc.docstatus === 1 && frm.doc.status !== 'Completed') {
            frm.add_custom_button('Complete Booking', () => {
                frm.set_value('status', 'Completed');
                frm.save();
            }, 'Actions');
        }
        
        // Add booking timeline
        if (frm.doc.docstatus === 1) {
            addBookingTimeline(frm);
        }
    },
    
    customer: function(frm) {
        // Auto-populate customer details
        if (frm.doc.customer) {
            frappe.call({
                method: 'frappe.client.get',
                args: {
                    doctype: 'Customer',
                    name: frm.doc.customer
                },
                callback: (r) => {
                    if (r.message) {
                        frappe.show_alert({
                            message: `Customer loaded: ${r.message.customer_name}`,
                            indicator: 'blue'
                        }, 3);
                    }
                }
            });
        }
    }
});

frappe.ui.form.on('Item', {
    refresh: function(frm) {
        // Rename to "Service"
        frm.page.set_title_sub('Service: ' + frm.doc.item_name);
        
        // Add quick actions
        if (!frm.is_new()) {
            frm.add_custom_button('View Bookings', () => {
                frappe.set_route('List', 'Sales Order Item', {
                    'item_code': frm.doc.item_code
                });
            });
        }
    }
});

function addBookingTimeline(frm) {
    const timeline = `
        <div class="booking-timeline" style="
            margin-top: 16px;
            padding: 16px;
            background: #f8fafc;
            border-radius: 8px;
            border-left: 4px solid #667eea;
        ">
            <h4 style="margin: 0 0 12px 0; color: #1e293b;">Booking Timeline</h4>
            <div class="timeline-item" style="margin-bottom: 8px;">
                ✅ <strong>Booked:</strong> ${frappe.datetime.str_to_user(frm.doc.creation)}
            </div>
            <div class="timeline-item" style="margin-bottom: 8px;">
                📅 <strong>Scheduled:</strong> ${frappe.datetime.str_to_user(frm.doc.delivery_date)}
            </div>
            <div class="timeline-item">
                💳 <strong>Status:</strong> <span style="
                    background: #4ade80;
                    color: white;
                    padding: 2px 8px;
                    border-radius: 4px;
                    font-size: 12px;
                ">${frm.doc.status}</span>
            </div>
        </div>
    `;
    
    frm.fields_dict['items'].grid.wrapper.insertAdjacentHTML('beforebegin', timeline);
}

// Custom list view enhancements
frappe.listview_settings['Sales Order'] = {
    onload: function(listview) {
        // Add custom filter buttons
        listview.page.add_inner_button('Today\'s Bookings', () => {
            listview.filter_area.add([[
                'Sales Order', 'delivery_date', '=', frappe.datetime.get_today()
            ]]);
        });
        
        listview.page.add_inner_button('This Week', () => {
            listview.filter_area.add([[
                'Sales Order', 'delivery_date', 'Between', [
                    frappe.datetime.week_start(),
                    frappe.datetime.week_end()
                ]
            ]]);
        });
    },
    
    get_indicator: function(doc) {
        const status_colors = {
            'Draft': 'grey',
            'To Deliver and Bill': 'orange',
            'To Deliver': 'yellow',
            'To Bill': 'lightblue',
            'Completed': 'green',
            'Cancelled': 'red'
        };
        
        return [doc.status, status_colors[doc.status] || 'grey', 'status,=,' + doc.status];
    }
};

// Initialize on page load
$(document).ready(() => {
    console.log('🎮 BookingZone Admin Portal Ready!');
    
    // Add floating AI assistant button
    const fabButton = `
        <a href="/ai-assistant.html" target="_blank" style="
            position: fixed;
            bottom: 24px;
            right: 24px;
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
            cursor: pointer;
            z-index: 9999;
            transition: transform 0.3s ease;
            text-decoration: none;
        " onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
            <span style="font-size: 28px;">🤖</span>
        </a>
    `;
    
    $('body').append(fabButton);
});


