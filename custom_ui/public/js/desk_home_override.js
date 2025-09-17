// apps/nova_ui/nova_ui/public/js/desk_home_override.js

(() => {
  console.log("[nova_ui] desk_home_override loaded");

  setTimeout(() => {
    const section = document.querySelector(".layout-main-section");
    if (!section) return;

    section.innerHTML = `
    <style>
        .nova-grid {
        padding: 20px;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
        gap: 30px;
        justify-items: center;
        color: black;
        background-color: #f5e3b9ff;
        border-radius: 10px;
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
        border-radius: 50%;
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

        /* color variations based on screenshot */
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
    
   <div class="nova-grid">
    <div class="nova-card" onclick="frappe.set_route('app/sales-invoice')">
        <div class="nova-icon c-green">🧾</div><div>Sales Invoice</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/purchase-invoice')">
        <div class="nova-icon c-red">🧾</div><div>Purchase Invoice</div>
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
        <div class="nova-icon c-yellow">📦</div><div>Items</div>
    </div>
    <div class="nova-card" onclick="frappe.set_route('app/stock-entry')">
        <div class="nova-icon c-grey">📥</div><div>Stock Entry</div>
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
        <div class="nova-icon c-purple">🏭</div><div>Warehouse</div>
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
</div>

    `;

    const EXTRA_STYLE = `
<style id="nova-ui-custom-style">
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
    body, .page-container, .page-head, .page-head-content, .layout-main-section, .layout-main-section-wrapper ,.widget ,.page-form ,.filter-section, .standard-filter-section{
        background-color: #f6dca0ff !important;
    }
    .item-anchor:hover {
        background-color: #fccf64ff !important;
    }

    /* Navbar styling */
    .navbar {
        height: 60px !important;
        font-size: 16px !important;
        background-color: #e4a423ff !important;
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
