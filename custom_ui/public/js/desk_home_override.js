// apps/nova_ui/nova_ui/public/js/desk_home_override.js
// apps/nova_ui/nova_ui/public/js/desk_home_override.js
// apps/nova_ui/nova_ui/public/js/desk_home_override.js
(() => {
  console.log("[nova_ui] desk_home_override loaded");

  setTimeout(() => {
    const section = document.querySelector(".layout-main-section");
    if (!section) return;

    console.log("[nova_ui] desk_home_minnav observer loaded");

    // ==========================
    // MiniNav creation function
    // ==========================
    const createMiniNav = () => {
      const pageHead = document.querySelector(".page-head");
      if (!pageHead) return;

      const leftContainer =
        pageHead.querySelector(".page-title") ||
        pageHead.querySelector(".breadcrumb-area") ||
        pageHead;

      if (leftContainer.querySelector(".page-head-minnav")) return;

      const miniNav = document.createElement("div");
      miniNav.className = "page-head-minnav";
      miniNav.style.display = "flex";
      miniNav.style.gap = "12px";
      miniNav.style.alignItems = "center";
      miniNav.style.marginLeft = "20px";
      miniNav.style.width = "100%";

      // ==========================
      // Create sliding dashboard container
      // ==========================
      let dashboardContainer = document.getElementById("sliding-dashboard");
      if (!dashboardContainer) {
        dashboardContainer = document.createElement("div");
        dashboardContainer.id = "sliding-dashboard";
        dashboardContainer.style.position = "absolute";
        dashboardContainer.style.top = "0";
        // dashboardContainer.style.left = "100%"; // hidden initially
        dashboardContainer.style.width = "70%";
        dashboardContainer.style.height = "100%";
        dashboardContainer.style.margin = "0 -200px -200px 90px";
        dashboardContainer.style.backgroundColor = "#f6dca0ff";
        dashboardContainer.style.transition = "left 0.4s ease";
        dashboardContainer.style.zIndex = "999";
        section.style.position = "relative"; // parent positioned
        section.appendChild(dashboardContainer);
      }

      // Close dashboard if clicked on background
      dashboardContainer.addEventListener("click", (e) => {
        if (e.target === dashboardContainer) {
          dashboardContainer.style.left = "100%"; // slide out
        }
      });

      // ==========================
      // Modules with submenus
      // ==========================
      const modules = [
        {
          name: "Selling",
          submenu: [
            { name: "📜 Quotations", route: "app/quotation" },
            { name: "📦 Delivery Note", route: "app/delivery-note" },
            { name: "🧾 Sales Invoice", route: "app/sales-invoice" },
            { name: "👤 Customer", route: "app/customer" },
            { name: "📋 Item", route: "app/item" },
            { name: "🧾 Sales Order", route: "app/sales-order" },
          ],
        },
        {
          name: "Buying",
          submenu: [
            { name: "📜 Purchase Invoice", route: "app/purchase-invoice" },
            { name: "📦 Purchase Receipt", route: "app/purchase-receipt" },
            { name: "📋 Item", route: "app/item" },
            { name: "🧾 Purchase Order", route: "app/purchase-order" },
          ],
        },
        {
          name: "Stock",
          submenu: [
            { name: "📥 Payment", route: "app/payment-entry" },
            { name: "📦 Stock Entry", route: "app/stock-entry" },
            { name: "📦 Delivery Note", route: "app/delivery-note" },
            { name: "📘 Item Group", route: "app/item-group" },
            { name: "📋 Item", route: "app/item" },
          ],
        },
        {
          name: "HR",
          submenu: [
            { name: "🏢 Employee", route: "app/employee" },
            { name: "💵 Salary Component", route: "app/salary-component" },
            { name: "📥 Salary Structure", route: "app/salary-structure" },
            { name: "📘 Salary Structure Assignment", route: "app/salary-structure-assignment" },
            { name: "📅 Attendance", route: "app/attendance" },
            { name: "📑 Payroll", route: "app/payroll" },
            { name: "📄 Salary Slip", route: "app/salary-slip" },
          ],
        },
        {
          name: "Manufacturing",
          submenu: [
            { name: "📦 Bill of Materials", route: "app/bill-of-materials" },
            { name: "📋 Work Order", route: "app/work-order" },
            { name: "🛠️ Job Card", route: "app/job-card" },
          ],
        },
        {
          name: "CRM",
          submenu: [
            { name: "📋 Leads", route: "app/lead" },
            { name: "📋 Opportunities", route: "app/opportunity" },
            { name: "👤 Customers", route: "app/customer" },
          ],
        },
        {
          name: "Projects",
          submenu: [
            { name: "📋 Project", route: "app/project" },
            { name: "📋 Task", route: "app/task" },
            { name: "👤 Customers", route: "app/customer" },
          ],
        },
      ];

      modules.forEach((mod) => {
        const wrapper = document.createElement("div");
        wrapper.className = "minnav-item";
        wrapper.style.position = "relative";

        const btn = document.createElement("button");
        btn.innerText = mod.name;
        btn.className = "minnav-btn";

        const dropdown = document.createElement("div");
        dropdown.className = "minnav-dropdown";

        const buildSubmenu = (submenu, parent) => {
          submenu.forEach((sub) => {
            const item = document.createElement("div");
            item.innerHTML = sub.name;
            item.className = "minnav-subitem";

            if (sub.submenu) {
              const nested = document.createElement("div");
              nested.className = "minnav-nested";
              buildSubmenu(sub.submenu, nested);
              item.appendChild(nested);

              item.onmouseenter = () => (nested.style.display = "block");
              item.onmouseleave = () => (nested.style.display = "none");

              if (sub.route) {
                item.onclick = (e) => {
                  e.stopPropagation();
                  frappe.set_route(sub.route);
                };
              }
            } else {
              item.onclick = () => frappe.set_route(sub.route);
            }

            parent.appendChild(item);
          });
        };

        buildSubmenu(mod.submenu, dropdown);

        wrapper.appendChild(btn);
        wrapper.appendChild(dropdown);

        wrapper.onmouseenter = () => (dropdown.style.display = "block");
        wrapper.onmouseleave = () => (dropdown.style.display = "none");

        miniNav.appendChild(wrapper);
      });

      // ==========================
      // Dashboard toggle button
      // ==========================
      let dashboardVisible = false;
      const rightBtn = document.createElement("button");
      rightBtn.innerHTML = "➡️";
      rightBtn.className = "dashboard-btn";

      rightBtn.onclick = () => {
        if (!dashboardVisible) {
          dashboardContainer.innerHTML = `
             <style>
    .minnav-btn {
  width: 140px;
  padding: 6px 12px;
  border: 1px solid #d3a64cff;
  border-radius: 6px;
  cursor: pointer;
  background-color: #fae6b7ff;
  color: #0d0d0d;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.3s ease;
}

/* hover animation */
.minnav-btn:hover {
  background-color: #ffcd6aff;
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 6px 12px rgba(0,0,0,0.25);
}

    @keyframes zoomInUp {
  0% {
    opacity: 0;
    transform: scale(0.8) translateY(-30px);
  }
  60% {
    opacity: 1;
    transform: scale(1.05) translateY(10px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes zoomOut {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.8);
  }
}

.nova-animate-in {
  animation: zoomInUp 0.4s ease forwards;
}

.nova-animate-out {
  animation: zoomOut 0.3s ease forwards;
}

        .nova-grid {
        padding: 20px;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
        gap: 30px;
        justify-items: center;
        color: black;
        background-color: #f5e3b9ff;
        border-radius: 10px;
        margin: 20px;
        }
        .nova-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        cursor: pointer;
        }
        .nova-icon {
        width: 80px;
        height: 80px;
        border-radius: 20%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 10px;
        box-shadow: 0 3px 6px rgba(0,0,0,0.15);
        font-size: 28px;
        color: white;
        font-weight: bold;
        background: gray; /* fallback */
        }
        
        .nova-icon:hover {
        transform: scale(1.1);
        transition: transform 0.2s;
        box-shadow: 0 6px 12px rgba(0,0,0,0.25);
        }

        .nova-icon img {
    border-radius: 20%;
    width: 50px;
    height: 50px;
    object-fit: contain;
}

        /* color variations based on screenshot */
        .c-f5e3b9ff { background: #f5e3b9ff; }
        // .c-white { background: #ffffff; color: black; }
        .c-red { background: #e74c3c; }
        .c-purple { background: #9b59b6; }
        .c-yellow { background: #f1c40f; }
        .c-teal { background: #16a085; }
        .c-pink { background: #ff6b81; }
        .c-grey { background: #7f8c8d; }
        .c-brown { background: #a0522d; }
        .c-green { background: #27ae60; }
        .c-blue { background: #3498db; }
        .c-orange { background: #e67e22; }
    </style>
    
   <div class="nova-grid" nova-animate-in>

          <div class="nova-card" onclick="frappe.set_route('app/dashboard-view/Outstanding%20Distributors%20over%2060%20Days')">
        <div class="nova-icon c-yellow"><img src="/assets/custom_ui/images/D2.png" style="width:60px; height:50px; object-fit: contain;" /></div><div>Outstanding Distributors over 60 Days
</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/dashboard-view/Total%20Outstanding%20Creditors')">
        <div class="nova-icon c-brown"><img src="/assets/custom_ui/images/creditor.png" style="width:60px; height:50px; object-fit: contain;" /></div><div>Total Outstanding Creditors
</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/dashboard-view/Product%20Ageing%20over%20180%20Days')">
        <div class="nova-icon c-orange"><img src="/assets/custom_ui/images/time.png" style="width:80px; height:80px; object-fit: contain;" /></div><div>Product Ageing over 180 Days
</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/dashboard-view/Top%20100%20selling%20items')">
        <div class="nova-icon c-green"><img src="/assets/custom_ui/images/economy.png" style="width:80px; height:80px; object-fit: contain;" /></div><div>Top 100 selling items</div>
    </div>
    


<div class="nova-card" onclick="frappe.set_route('app/dashboard-view/Total%20outstanding%20Debtors')">
        <div class="nova-icon c-red"><img src="/assets/custom_ui/images/bar-chart.png" style="width:60px; height:50px; object-fit: contain;" /></div><div>Total Outstanding Debtors</div>
    </div>
    

    <div class="nova-card" onclick="frappe.set_route('app/dashboard-view/Accounts')">
        <div class="nova-icon c-orange"><img src="/assets/custom_ui/images/saleinvoice.png" style="width:80px; height:80px; object-fit: contain;" /></div><div>Accounts Dashboard</div>
    </div>
    <div class="nova-card" onclick="selling()">
        <div class="nova-icon c-red"><img src="/assets/custom_ui/images/purchaseinvoice.png" style="width:70px; height:80px; object-fit: contain;" /></div><div>Purchase Module</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/sales-order')">
    
        <div class="nova-icon c-teal">📦</div><div>Sales Order</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/purchase-order')">
        <div class="nova-icon c-orange">📥</div><div>Purchase Order</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/customer')">
        <div class="nova-icon c-blue">👤</div><div>Customer</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/supplier')">
        <div class="nova-icon c-red">🏢</div><div>Supplier</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/item')">
        <div class="nova-icon c-yellow"><img src="/assets/custom_ui/images/item.png" style="width:100px; height:100px; object-fit: contain;" /></div><div>Items</div>
        
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/stock-entry')">
        <div class="nova-icon c-grey"><img src="/assets/custom_ui/images/stock.png" style="width:50px; height:50px; object-fit: contain;" /></div><div>Stock Entry</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/payment-entry')">
        <div class="nova-icon c-purple">💵</div><div>Payment Entry</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/journal-entry')">
        <div class="nova-icon c-brown">📘</div><div>Journal Entry</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/project')">
        <div class="nova-icon c-purple">📁</div><div>Project</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/task')">
        <div class="nova-icon c-pink">✅</div><div>Task</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/employee')">
        <div class="nova-icon c-blue">🧑‍💼</div><div>Employee</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/company')">
        <div class="nova-icon c-green">🏛️</div><div>Company</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/bom')">
        <div class="nova-icon c-yellow">🛠️</div><div>BOM</div>
    </div>
  <div class="nova-card" onclick="frappe.set_route('app/warehouse')">
    <div class="nova-icon c-purple">
<img src="/assets/custom_ui/images/warehouse.png" style="width:60px; height:60px; object-fit: contain;" />    </div>
    <div>Warehouse</div>
</div>

    <div class="nova-card" onclick="frappe.set_route('app/account')">
        <div class="nova-icon c-grey">📊</div><div>Chart of Accounts</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/quality-inspection')">
        <div class="nova-icon c-blue">🔍</div><div>Quality Inspection</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/blog-post')">
        <div class="nova-icon c-orange">✍️</div><div>Blog</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/email-account')">
    
        <div class="nova-icon c-pink">📧</div><div>Email</div>
    </div>
    <div class="nova-card" onclick="showMoreApps()">
    <div class="nova-icon c-black">➕</div><div>More Apps</div>
    
</div>
</div>
</div>
</div>

          `;
          dashboardContainer.style.left = "20%"; // slide in
        } else {
          dashboardContainer.style.left = "100%"; // slide out
        }
        dashboardVisible = !dashboardVisible;
      };

       window.showMoreApps = function() {
  let d = new frappe.ui.Dialog({
    title: 'More Apps',
    fields: [{ fieldtype: 'HTML', fieldname: 'apps_html' }]
  });

  let html = `
    <div class="nova-grid nova-animate-in">
      <div class="nova-card" onclick="frappe.set_route('app/leave-application')">
          <div class="nova-icon c-green">📅</div><div>Leave Application</div>
      </div>
      <div class="nova-card" onclick="frappe.set_route('app/attendance')">
          <div class="nova-icon c-blue">📝</div><div>Attendance</div>
      </div>
      <div class="nova-card" onclick="frappe.set_route('app/holiday')">
          <div class="nova-icon c-red">🎉</div><div>Holiday List</div>
      </div>
      <div class="nova-card" onclick="frappe.set_route('app/issue')">
          <div class="nova-icon c-purple">🐞</div><div>Issues</div>
      </div>
      <div class="nova-card" onclick="frappe.set_route('app/salary-slip')">
          <div class="nova-icon c-yellow">💰</div><div>Salary Slip</div>
      </div>
    </div>
  `;

  d.fields_dict.apps_html.$wrapper.html(html);

  // add animation when dialog opens
  setTimeout(() => {
    d.$wrapper.find('.nova-grid').addClass('nova-animate-in');
  }, 10);

  d.show();
};



  window.selling = function() {
  let d = new frappe.ui.Dialog({
    title: 'More Apps',
    fields: [{ fieldtype: 'HTML', fieldname: 'apps_html' }]
  });

  let html = `
    <div class="nova-grid nova-animate-in">
      <div class="nova-card" onclick="frappe.set_route('app/leave-application')">
          <div class="nova-icon c-green">📅</div><div>Purchase Invoice</div>
      </div>
      <div class="nova-card" onclick="frappe.set_route('app/attendance')">
          <div class="nova-icon c-blue">📝</div><div>Purchase Order</div>
      </div>
      <div class="nova-card" onclick="frappe.set_route('app/holiday')">
          <div class="nova-icon c-red">🎉</div><div>Purchase Receipt</div>
      </div>
      <div class="nova-card" onclick="frappe.set_route('app/issue')">
          <div class="nova-icon c-purple">🐞</div><div>Issues</div>
      </div>
      <div class="nova-card" onclick="frappe.set_route('app/salary-slip')">
          <div class="nova-icon c-yellow">💰</div><div>Payment Entry</div>
      </div>
      <div class="nova-card" onclick="frappe.set_route('app/salary-slip')">
          <div class="nova-icon c-yellow">🔍</div><div>Quotation</div>
      </div>
    </div>
  `;

  d.fields_dict.apps_html.$wrapper.html(html);

  // add animation when dialog opens
  setTimeout(() => {
    d.$wrapper.find('.nova-grid').addClass('nova-animate-in');
  }, 10);

  d.show();
};




      miniNav.appendChild(rightBtn);
      leftContainer.appendChild(miniNav);
    };

    // ==========================
    // Observe DOM for header changes
    // ==========================
    const observer = new MutationObserver(() => {
      createMiniNav();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(createMiniNav, 1500);

    // ==========================
    // Custom Extra Styles
    // ==========================
    const EXTRA_STYLE = `
<style id="nova-ui-custom-style">
  .minnav-btn { width: 150px; padding: 6px 12px; border: none; border-radius: 6px; cursor: pointer; background-color: #ecc36e; color: #0d0d0d; font-size: 13px; font-weight: 500; transition: all 0.3s ease; }
  .minnav-btn:hover { background-color: #e4a423; transform: translateY(-2px); }
  .minnav-dropdown { position: absolute; top: 100%; left: 0; background: #fff; border: 1px solid #ccc; border-radius: 6px; box-shadow: 0 4px 8px rgba(0,0,0,0.15); display: none; min-width: 200px; z-index: 9999; }
  .minnav-subitem { padding: 8px 12px; font-size: 13px; cursor: pointer; }
  .minnav-subitem:hover { background: #f2f2f2; }
  .dashboard-btn {
  position: fixed;          /* stays fixed on screen */
  right: 10px;              /* 10px from right edge */
  top: 50%;                 /* vertically center */
  transform: translateY(-50%);
  
  padding: 10px 14px;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  background-color: #ffffffff;
  color: #fff;
  font-size: 18px;
  font-weight: bold;
  z-index: 2000;           /* stays above dashboard */
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  transition: background 0.3s ease, transform 0.2s ease;
}

.dashboard-btn:hover {
  background-color: #e4a423;
  transform: translateY(-50%) scale(1.1);
}

  #sliding-dashboard { position: absolute; top:0; left:100%; width:100%; height:100%; background:#fff; box-shadow:-4px 0 12px rgba(0,0,0,0.2); transition:left 0.5s ease; z-index:999; overflow-y:auto; }
  #sliding-dashboard h2 { padding: 20px; font-size:20px; }

    /* scrolling */
  // overflow-y: auto;
  // overflow-x: hidden;
  // scrollbar-width: thin;
  // /* smooth scrolling */
  // scroll-behavior: smooth;

    .dashboard-arrow {
      display: inline-block;
      transition: transform 0.3s ease;
    }


    .nova-card:hover .dashboard-arrow {
      transform: translateX(5px);
    }
    /* Hide sidebar */
    /*
    .layout-side-section {
        display: none !important;
    }
    .layout-main-section-wrapper {
        margin-left: 0 !important;
    }
    */

    /* Background for main content */
    body, .page-container, 
   .page-head-content, .page-head
,.page-head-minnav{

 background-color: #ffeec5ff !important;
}
    button .btn .btn-primary, .btn-sm, .primary-action {
        background-color: #8ee5f7ff !important;
        color: black !important;
    }
      .layout-main-section, .layout-main-section-wrapper ,.widget ,.page-form ,.filter-section, .standard-filter-section{
        background-color: #fdf4deff !important;
    }
    .item-anchor:hover {
        background-color: #ffdc8aff !important;
    }

    /* Navbar styling */
    .navbar {
        height: 60px !important;
        font-size: 16px !important;
        background-color: #ffcc65ff !important;
    }
    .navbar .navbar-brand, 
    .navbar .nav-link, 
    .navbar .navbar-text{
        font-family: 'Segoe UI', sans-serif !important;
        font-weight: 500;
        font-size: 15px !important;
    }

</style>
`;
    document.head.insertAdjacentHTML("beforeend", EXTRA_STYLE);

  }, 1000);

  // ==========================
  // Auto-redirect to Dashboard on first load
  // ==========================
  // 🚀 Auto-redirect to Dashboard on first load
  // 🚀 Force redirect to Accounts Dashboard on first load
frappe.ready(() => {
  setTimeout(() => {
    const current_route = frappe.get_route();

    console.log("Current route on load:", current_route);

    // If user is on home, workspaces, or nothing → redirect
    if (
      !current_route.length ||
      current_route[0] === "home" ||
      current_route[0] === "workspaces" ||
      current_route[0] === ""
    ) {
      frappe.set_route("dashboard-view", "Accounts");
    }
  }, 500); // wait half a second so ERPNext finishes routing
});

})();





// (() => {
//   console.log("[nova_ui] desk_home_override loaded");

//   const renderNovaUI = () => {
//     // Check route - only run on Home page
//     const route = frappe.get_route().join("/");
//     if (route !== "app/home") return;

//     const section = document.querySelector(".layout-main-section");
//     if (!section) return;

//     // Avoid double injection
//     if (document.querySelector(".nova-grid-wrapper")) return;

//     // Replace only on home
//     section.innerHTML = `
//       <style>
//         .nova-grid {
//           padding: 20px;
//           display: grid;
//           grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
//           gap: 30px;
//           justify-items: center;
//           color: black;
//           background-color: #91cfc4;
//           border-radius: 10px;
//         }
//         .nova-card {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           text-align: center;
//           cursor: pointer;
//         }
//         .nova-icon {
//           width: 80px;
//           height: 80px;
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           margin-bottom: 10px;
//           box-shadow: 0 3px 6px rgba(0,0,0,0.15);
//           font-size: 28px;
//           color: white;
//           font-weight: bold;
//           background: gray;
//         }
//         .nova-icon:hover {
//           transform: scale(1.1);
//           transition: transform 0.2s;
//           box-shadow: 0 6px 12px rgba(0,0,0,0.25);
//         }
//         .c-red { background: #e74c3c; }
//         .c-purple { background: #9b59b6; }
//         .c-yellow { background: #f1c40f; }
//         .c-teal { background: #16a085; }
//         .c-pink { background: #ff6b81; }
//         .c-grey { background: #7f8c8d; }
//         .c-brown { background: #a0522d; }
//         .c-green { background: #27ae60; }
//         .c-blue { background: #3498db; }
//         .c-orange { background: #e67e22; }
//       </style>
  
//    <div class="nova-grid">
//     <div class="nova-card" onclick="frappe.set_route('app/sales-invoice')">
//         <div class="nova-icon c-green">🧾</div><div>Sales Invoice</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/purchase-invoice')">
//         <div class="nova-icon c-red">🧾</div><div>Purchase Invoice</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/sales-order')">
//         <div class="nova-icon c-teal">📦</div><div>Sales Order</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/purchase-order')">
//         <div class="nova-icon c-orange">📥</div><div>Purchase Order</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/customer')">
//         <div class="nova-icon c-blue">👤</div><div>Customer</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/supplier')">
//         <div class="nova-icon c-red">🏢</div><div>Supplier</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/item')">
//         <div class="nova-icon c-yellow">📦</div><div>Items</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/stock-entry')">
//         <div class="nova-icon c-grey">📥</div><div>Stock Entry</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/payment-entry')">
//         <div class="nova-icon c-purple">💵</div><div>Payment Entry</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/journal-entry')">
//         <div class="nova-icon c-brown">📘</div><div>Journal Entry</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/project')">
//         <div class="nova-icon c-purple">📁</div><div>Project</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/task')">
//         <div class="nova-icon c-pink">✅</div><div>Task</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/employee')">
//         <div class="nova-icon c-blue">🧑‍💼</div><div>Employee</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/company')">
//         <div class="nova-icon c-green">🏛️</div><div>Company</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/bom')">
//         <div class="nova-icon c-yellow">🛠️</div><div>BOM</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/warehouse')">
//         <div class="nova-icon c-purple">🏭</div><div>Warehouse</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/account')">
//         <div class="nova-icon c-grey">📊</div><div>Chart of Accounts</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/quality-inspection')">
//         <div class="nova-icon c-blue">🔍</div><div>Quality Inspection</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/blog-post')">
//         <div class="nova-icon c-orange">✍️</div><div>Blog</div>
//     </div>
//     <div class="nova-card" onclick="frappe.set_route('app/email-account')">
//         <div class="nova-icon c-pink">📧</div><div>Email</div>
//     </div>
// </div>

//     `;
//   };

//   // Run on first load
//   setTimeout(() => renderNovaUI(), 500);

//   // Run whenever route changes (so only on /app/home)
//   frappe.router.on("change", () => renderNovaUI());

// })();
