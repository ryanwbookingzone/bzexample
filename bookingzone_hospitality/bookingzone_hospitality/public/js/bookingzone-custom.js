/**
 * BookingZone Hospitality Custom JavaScript
 * Modern interactions and enhancements
 */

frappe.provide("bookingzone");

// Initialize BookingZone customizations
$(document).ready(function () {
  bookingzone.init();
});

bookingzone = {
  init: function () {
    this.addCustomStyles();
    this.setupKeyboardShortcuts();
    this.enhanceNavigation();
    this.setupQuickActions();
    console.log("🎯 BookingZone Hospitality loaded");
  },

  addCustomStyles: function () {
    // Add custom logo if not already present
    if ($(".navbar-brand img").length === 0) {
      $(".navbar-brand").prepend(
        '<span class="bz-logo">🎯</span> BookingZone '
      );
    }

    // Add animation class to cards on load
    setTimeout(() => {
      $(".frappe-card, .widget").addClass("bz-fade-in");
    }, 100);
  },

  setupKeyboardShortcuts: function () {
    // Quick booking shortcut (Alt + B)
    $(document).on("keydown", function (e) {
      if (e.altKey && e.key === "b") {
        e.preventDefault();
        bookingzone.showQuickBooking();
      }

      // Quick search (Alt + S)
      if (e.altKey && e.key === "s") {
        e.preventDefault();
        $(".search-bar input").focus();
      }

      // New reservation (Alt + R)
      if (e.altKey && e.key === "r") {
        e.preventDefault();
        frappe.new_doc("Hotel Reservation");
      }

      // New game card (Alt + G)
      if (e.altKey && e.key === "g") {
        e.preventDefault();
        frappe.new_doc("Game Card");
      }
    });
  },

  enhanceNavigation: function () {
    // Add hover effects to sidebar items
    $(".desk-sidebar-item").on("mouseenter", function () {
      $(this).addClass("bz-hover");
    }).on("mouseleave", function () {
      $(this).removeClass("bz-hover");
    });
  },

  setupQuickActions: function () {
    // Add quick action floating button
    if ($("#bz-quick-action").length === 0) {
      $("body").append(`
        <div id="bz-quick-action" class="bz-fab" title="Quick Actions (Alt+B)">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 5v14M5 12h14"/>
          </svg>
        </div>
      `);

      $("#bz-quick-action").on("click", function () {
        bookingzone.showQuickBooking();
      });

      // Add FAB styles
      $("<style>").prop("type", "text/css").html(`
        .bz-fab {
          position: fixed;
          bottom: 24px;
          right: 24px;
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4);
          transition: all 0.3s ease;
          z-index: 9999;
        }
        .bz-fab:hover {
          transform: scale(1.1) rotate(90deg);
          box-shadow: 0 8px 30px rgba(102, 126, 234, 0.5);
        }
        .bz-fade-in {
          animation: bzFadeIn 0.5s ease forwards;
        }
        @keyframes bzFadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .bz-hover {
          transform: translateX(4px);
        }
      `).appendTo("head");
    }
  },

  showQuickBooking: function () {
    let d = new frappe.ui.Dialog({
      title: "🎯 Quick Actions",
      size: "large",
      fields: [
        {
          fieldtype: "HTML",
          options: `
            <div class="bz-quick-actions-grid">
              <div class="bz-quick-action-item" data-action="hotel">
                <div class="bz-qa-icon">🏨</div>
                <div class="bz-qa-title">Hotel Reservation</div>
                <div class="bz-qa-desc">Book a room</div>
              </div>
              <div class="bz-quick-action-item" data-action="entertainment">
                <div class="bz-qa-icon">🎳</div>
                <div class="bz-qa-title">Entertainment</div>
                <div class="bz-qa-desc">Bowling, Arcade, VR</div>
              </div>
              <div class="bz-quick-action-item" data-action="gamecard">
                <div class="bz-qa-icon">💳</div>
                <div class="bz-qa-title">Game Card</div>
                <div class="bz-qa-desc">Issue or reload</div>
              </div>
              <div class="bz-quick-action-item" data-action="pos">
                <div class="bz-qa-icon">🍕</div>
                <div class="bz-qa-title">POS Order</div>
                <div class="bz-qa-desc">F&B or Retail</div>
              </div>
            </div>
            <style>
              .bz-quick-actions-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 16px;
                padding: 16px 0;
              }
              .bz-quick-action-item {
                background: var(--bz-gradient-card, linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%));
                border: 1px solid var(--bz-border, rgba(102, 126, 234, 0.3));
                border-radius: 12px;
                padding: 24px;
                text-align: center;
                cursor: pointer;
                transition: all 0.3s ease;
              }
              .bz-quick-action-item:hover {
                transform: translateY(-4px);
                border-color: #667eea;
                box-shadow: 0 8px 25px rgba(102, 126, 234, 0.2);
              }
              .bz-qa-icon {
                font-size: 40px;
                margin-bottom: 12px;
              }
              .bz-qa-title {
                font-weight: 600;
                font-size: 16px;
                margin-bottom: 4px;
              }
              .bz-qa-desc {
                color: var(--bz-text-secondary, #94a3b8);
                font-size: 13px;
              }
            </style>
          `,
        },
      ],
    });

    d.show();

    // Handle click events
    d.$wrapper.find(".bz-quick-action-item").on("click", function () {
      let action = $(this).data("action");
      d.hide();

      switch (action) {
        case "hotel":
          frappe.new_doc("Hotel Reservation");
          break;
        case "entertainment":
          frappe.new_doc("Booking");
          break;
        case "gamecard":
          bookingzone.showGameCardDialog();
          break;
        case "pos":
          frappe.set_route("point-of-sale");
          break;
      }
    });
  },

  showGameCardDialog: function () {
    let d = new frappe.ui.Dialog({
      title: "💳 Game Card Actions",
      fields: [
        {
          fieldtype: "Select",
          fieldname: "action",
          label: "Action",
          options: ["Issue New Card", "Reload Balance", "Check Balance", "Transfer Balance"],
          reqd: 1,
        },
        {
          fieldtype: "Data",
          fieldname: "card_number",
          label: "Card Number",
          depends_on: "eval:doc.action !== 'Issue New Card'",
        },
        {
          fieldtype: "Currency",
          fieldname: "amount",
          label: "Amount",
          depends_on: "eval:['Reload Balance', 'Transfer Balance'].includes(doc.action)",
        },
        {
          fieldtype: "Link",
          fieldname: "customer",
          label: "Customer",
          options: "Customer",
          depends_on: "eval:doc.action === 'Issue New Card'",
        },
        {
          fieldtype: "Select",
          fieldname: "card_type",
          label: "Card Type",
          options: ["Standard", "Premium", "VIP", "Family", "Event"],
          depends_on: "eval:doc.action === 'Issue New Card'",
          default: "Standard",
        },
      ],
      primary_action_label: "Execute",
      primary_action: function (values) {
        switch (values.action) {
          case "Issue New Card":
            frappe.new_doc("Game Card", {
              customer: values.customer,
              card_type: values.card_type,
            });
            d.hide();
            break;

          case "Reload Balance":
            frappe
              .call({
                method: "bookingzone_hospitality.game_card.doctype.game_card.game_card.load_balance",
                args: {
                  card_number: values.card_number,
                  amount: values.amount,
                  balance_type: "Dollar",
                },
              })
              .then((r) => {
                if (r.message.success) {
                  frappe.show_alert({
                    message: `Loaded $${values.amount} to card. New balance: $${r.message.new_balance}`,
                    indicator: "green",
                  });
                  d.hide();
                }
              });
            break;

          case "Check Balance":
            frappe
              .call({
                method: "bookingzone_hospitality.game_card.doctype.game_card.game_card.get_card_balance",
                args: { card_number: values.card_number },
              })
              .then((r) => {
                if (r.message) {
                  let bal = r.message.balances;
                  frappe.msgprint({
                    title: `Card: ${r.message.card_number}`,
                    message: `
                      <strong>Status:</strong> ${r.message.status}<br>
                      <strong>Customer:</strong> ${r.message.customer_name || "Guest"}<br>
                      <hr>
                      <strong>Dollar Balance:</strong> $${bal.dollar}<br>
                      <strong>Game Credits:</strong> ${bal.credits}<br>
                      <strong>Tickets:</strong> ${bal.tickets}<br>
                      <strong>Loyalty Points:</strong> ${bal.loyalty_points}<br>
                      <strong>Time (min):</strong> ${bal.time_minutes}
                    `,
                    indicator: "blue",
                  });
                }
              });
            break;

          case "Transfer Balance":
            frappe.prompt(
              { fieldname: "to_card", fieldtype: "Data", label: "Destination Card Number", reqd: 1 },
              (dest) => {
                frappe
                  .call({
                    method: "bookingzone_hospitality.game_card.doctype.game_card.game_card.transfer_balance",
                    args: {
                      from_card_number: values.card_number,
                      to_card_number: dest.to_card,
                      amount: values.amount,
                    },
                  })
                  .then((r) => {
                    if (r.message.success) {
                      frappe.show_alert({
                        message: `Transferred $${values.amount} successfully`,
                        indicator: "green",
                      });
                      d.hide();
                    }
                  });
              },
              "Transfer To"
            );
            break;
        }
      },
    });

    d.show();
  },

  // Utility: Format currency
  formatCurrency: function (value, currency = "USD") {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
    }).format(value);
  },

  // Utility: Show toast notification
  toast: function (message, type = "info") {
    frappe.show_alert({
      message: message,
      indicator: type === "success" ? "green" : type === "error" ? "red" : "blue",
    });
  },
};

// Extend Frappe form with custom booking features
frappe.ui.form.on("Hotel Reservation", {
  refresh: function (frm) {
    // Add custom button to check in
    if (frm.doc.status === "Confirmed" && !frm.is_new()) {
      frm.add_custom_button(__("Check In"), function () {
        frappe.call({
          method: "bookingzone_hospitality.hotel.doctype.hotel_reservation.hotel_reservation.check_in",
          args: { reservation_name: frm.doc.name },
          callback: function (r) {
            if (r.message) {
              frm.reload_doc();
              frappe.show_alert({ message: "Guest checked in successfully!", indicator: "green" });
            }
          },
        });
      }, __("Actions"));
    }

    // Add check out button
    if (frm.doc.status === "Checked In" && !frm.is_new()) {
      frm.add_custom_button(__("Check Out"), function () {
        frappe.call({
          method: "bookingzone_hospitality.hotel.doctype.hotel_reservation.hotel_reservation.check_out",
          args: { reservation_name: frm.doc.name },
          callback: function (r) {
            if (r.message) {
              frm.reload_doc();
              frappe.show_alert({ message: "Guest checked out successfully!", indicator: "green" });
            }
          },
        });
      }, __("Actions"));
    }
  },
});

// Console branding
console.log(
  "%c🎯 BookingZone Hospitality %cUnified Entertainment & Hotel Management",
  "background: linear-gradient(90deg, #667eea, #764ba2); color: white; padding: 8px 16px; border-radius: 4px; font-weight: bold;",
  "color: #667eea; padding: 8px 0;"
);

