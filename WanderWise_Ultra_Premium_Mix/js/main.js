const money = n => "₹" + Number(n || 0).toLocaleString("en-IN");
const getStore = key => { try { return JSON.parse(localStorage.getItem(key) || "[]") } catch (e) { return [] } };
const setStore = (key, val) => localStorage.setItem(key, JSON.stringify(val));
const params = new URLSearchParams(location.search);
const currentPage = location.pathname.split("/").pop() || "index.html";

function header() {
    const links = [["index.html", "Home"], ["destinations.html", "Destinations"], ["packages.html", "Tour Packages"], ["about.html", "About Us"], ["contact.html", "Contact Us"], ["my-bookings.html", "My Bookings"], ["login.html", "Admin"]];
    return `<header class="site-header"><div class="container nav-wrap"><a class="brand" href="index.html">Wander<span>Wise</span> ✦</a><button class="menu-toggle" id="menuToggle">☰</button><nav class="nav-links" id="navLinks">${links.map(([url, label]) => `<a class="${currentPage === url ? 'active' : ''}" href="${url}">${label}</a>`).join("")}</nav></div></header>`;
}



// function footer() { return `<footer class="footer"><div class="container"><div class="footer-grid"><div><h3>WanderWise Travel</h3><p>Thoughtful journeys, memorable experiences. Discover your next great escape with us.</p><p>✉ rohitdiwate5676@gmail.com<br>☎ +91 95270 82408</p></div><div><h3>Explore</h3><a href="destinations.html">Destinations</a><a href="packages.html">Tour Packages</a><a href="my-bookings.html">My Bookings</a></div><div><h3>Need help?</h3><a href="contact.html">Contact Us</a><a href="about.html">About Us</a><a href="login.html">Admin Login</a></div></div><div class="footer-bottom">© 2026 WanderWise Travel. Demo project built with HTML, CSS and JavaScript.</div></div></footer>
//     <a class="whatsapp" aria-label="WhatsApp" href="https://wa.me/919527082408?text=Hello%20WanderWise%2C%20I%20need%20travel%20information." target="_blank">◉</a>` }


function footer() {
    return `
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div>
                    <h3>WanderWise Travel</h3>
                    <p>Thoughtful journeys, memorable experiences. Discover your next great escape with us.</p>
                    <p>✉ rohitdiwate5676@gmail.com<br>☎ +91 95270 82408</p>
                </div>

                <div>
                    <h3>Explore</h3>
                    <a href="destinations.html">Destinations</a>
                    <a href="packages.html">Tour Packages</a>
                    <a href="my-bookings.html">My Bookings</a>
                </div>

                <div>
                    <h3>Need help?</h3>
                    <a href="contact.html">Contact Us</a>
                    <a href="about.html">About Us</a>
                    <a href="login.html">Admin Login</a>
                </div>
            </div>

            <div class="footer-bottom">
                © 2026 WanderWise Travel. Demo project built with HTML, CSS and JavaScript.
            </div>
        </div>
    </footer>

    <a class="whatsapp"
       aria-label="WhatsApp"
       href="https://wa.me/919527082408?text=Hello%20WanderWise%2C%20I%20need%20travel%20information."
       target="_blank"
       rel="noopener noreferrer">
        <i class="fa-brands fa-whatsapp"></i>
    </a>`;
}

function shell() { document.body.insertAdjacentHTML("afterbegin", header()); document.body.insertAdjacentHTML("beforeend", footer()); const toggle = document.getElementById("menuToggle"); toggle?.addEventListener("click", () => document.getElementById("navLinks").classList.toggle("open")); }
function pageHero(title, sub) { return `<section class="page-hero"><div class="container"><div class="eyebrow">WanderWise Travel</div><h1>${title}</h1><p>${sub}</p></div></section>` }
// function destinationCard(d) {
//     return `<article class="card"><img class="card-img" src="${d.image}" alt="${d.name}"><div class="card-body"><div class="section-kicker">${d.country} · ${d.type}</div><h3>${d.name}</h3><p>${d.description}</p><div class="meta"><span>Best time: ${d.best}</span></div><div class="price">${money(d.budget)} <small>estimated / person</small></div><div class="card-actions"><a class="btn btn-outline btn-small" href="destinations.html#${d.id}">Explore</a><a class="btn btn-primary btn-small" href="packages.html?destination=${encodeURIComponent(d.name)}">Packages</a></div></div></article>`
// }

function destinationCard(d) {
    return `<article class="card"><img class="card-img" src="${d.image}" alt="${d.name}"><div class="card-body"><div class="section-kicker">${d.country} · ${d.type}</div><h3>${d.name}</h3><p>${d.description}</p><div class="meta"><span>Best time: ${d.best}</span></div><div class="price">${money(d.budget)} <small>estimated / person</small></div><div class="card-actions"><a class="btn btn-primary btn-small" href="packages.html?destination=${encodeURIComponent(d.name)}">Packages</a></div></div></article>`
}

function packageCard(p) { return `<article class="card"><img class="card-img" src="${p.image}" alt="${p.name}"><div class="card-body"><div class="section-kicker">${p.category}</div><h3>${p.name}</h3><div class="meta"><span>📍 ${p.destination}</span><span>◷ ${p.days} Days / ${p.nights} Nights</span></div><p>${p.description}</p><div class="price">${money(p.adult * (1 - p.discount / 100))} <small>/ adult ${p.discount ? ` · ${p.discount}% off` : ""}</small></div><div class="card-actions"><a class="btn btn-outline btn-small" href="package-details.html?id=${p.id}">View Details</a><a class="btn btn-primary btn-small" href="booking.html?id=${p.id}">Book Now</a></div></div></article>` }
function initHome() {
    const popular = document.getElementById("popularDestinations"); if (popular) popular.innerHTML = destinations.slice(0, 3).map(destinationCard).join("");
    const featured = document.getElementById("featuredPackages"); if (featured) featured.innerHTML = packages.slice(0, 3).map(packageCard).join("");
    document.getElementById("homeSearch")?.addEventListener("submit", e => { e.preventDefault(); location.href = "packages.html?search=" + encodeURIComponent(document.getElementById("homeQuery").value) });
}
function initDestinations() {
    const list = document.getElementById("destinationList"); if (!list) return;
    const search = document.getElementById("destSearch"), filter = document.getElementById("destFilter"), sort = document.getElementById("destSort");
    function render() { let data = [...destinations]; const q = search.value.toLowerCase(); if (q) data = data.filter(d => (d.name + " " + d.country + " " + d.description).toLowerCase().includes(q)); if (filter.value !== "All") data = data.filter(d => filter.value === "Domestic" ? d.country === "India" : filter.value === "International" ? d.country !== "India" : d.type === filter.value); if (sort.value === "az") data.sort((a, b) => a.name.localeCompare(b.name)); if (sort.value === "za") data.sort((a, b) => b.name.localeCompare(a.name)); if (sort.value === "low") data.sort((a, b) => a.budget - b.budget); if (sort.value === "high") data.sort((a, b) => b.budget - a.budget); list.innerHTML = data.length ? data.map(destinationCard).join("") : `<div class="empty">No destinations match your search. Try another keyword or filter.</div>` }
    [search, filter, sort].forEach(x => x.addEventListener("input", render)); render();
}
function initPackages() {
    const list = document.getElementById("packageList"); if (!list) return;
    const search = document.getElementById("pkgSearch"), category = document.getElementById("pkgCategory"), destination = document.getElementById("pkgDestination"), budget = document.getElementById("pkgBudget"), sort = document.getElementById("pkgSort");
    destination.innerHTML = '<option value="All">All destinations</option>' + [...new Set(packages.map(p => p.destination))].map(x => `<option>${x}</option>`).join("");
    const pre = params.get("destination"); if (pre) destination.value = pre; search.value = params.get("search") || "";
    function render() { let data = [...packages]; let q = search.value.toLowerCase(); if (q) data = data.filter(p => (p.name + " " + p.destination + " " + p.description).toLowerCase().includes(q)); if (category.value !== "All") data = data.filter(p => p.category === category.value); if (destination.value !== "All") data = data.filter(p => p.destination === destination.value); if (budget.value !== "All") data = data.filter(p => p.adult <= Number(budget.value)); if (sort.value === "low") data.sort((a, b) => a.adult - b.adult); if (sort.value === "high") data.sort((a, b) => b.adult - a.adult); list.innerHTML = data.length ? data.map(packageCard).join("") : `<div class="empty">No packages found. Change your filters and try again.</div>` }
    [search, category, destination, budget, sort].forEach(x => x.addEventListener("input", render)); render();
}
function initDetails() {
    const p = packages.find(x => x.id === params.get("id")) || packages[0]; const root = document.getElementById("packageDetails"); if (!root) return;
    root.innerHTML = `<div class="detail-layout"><div><img class="detail-image" src="${p.image}" alt="${p.name}"><div class="section" style="padding:28px 0"><div class="section-kicker">Your journey</div><h2>${p.name}</h2><p>${p.description}</p><h3>What's included</h3><p>Accommodation: ${p.hotel}<br>Transportation: ${p.transport}<br>Food: ${p.food}</p><h3>Activities</h3><ul>${p.activities.map(a => `<li>${a}</li>`).join("")}</ul><h3>Day-wise itinerary</h3>${p.itinerary.map((x, i) => `<details class="itinerary-item"><summary>Day ${i + 1}</summary><p>${x}</p></details>`).join("")}<p class="small-note">Not included: personal expenses, optional activities and services not listed above. Final availability and inclusions are subject to confirmation.</p></div></div><aside><div class="card"><div class="card-body"><div class="section-kicker">${p.category}</div><h3>${p.destination}</h3><div class="price">${money(p.adult * (1 - p.discount / 100))} <small>/ adult</small></div><p>${p.days} Days / ${p.nights} Nights · ${p.discount}% discount</p><div class="summary"><div class="summary-row"><span>Adult price</span><b>${money(p.adult)}</b></div><div class="summary-row"><span>Child price</span><b>${money(p.child)}</b></div><div class="summary-row"><span>Discount</span><b>${p.discount}%</b></div></div><a class="btn btn-primary" style="width:100%" href="booking.html?id=${p.id}">Book This Package</a><a class="btn btn-outline" style="width:100%;margin-top:10px" target="_blank" href="https://wa.me/919527082408?text=${encodeURIComponent("Hello, I am interested in " + p.name + " to " + p.destination + ". Please share availability and details.")}">WhatsApp Enquiry</a></div></div></aside></div>`;
}
// function initBooking() {
//     const form = document.getElementById("bookingForm"); if (!form) return; const p = packages.find(x => x.id === params.get("id")) || packages[0];
//     document.getElementById("selectedPackage").innerHTML = `<option value="${p.id}">${p.name} – ${p.destination}</option>`;
//     const start = document.getElementById("startDate"), end = document.getElementById("endDate"); const today = new Date().toISOString().split("T")[0]; start.min = today; end.min = today;
//     function calc() { let a = +document.getElementById("adults").value || 0, c = +document.getElementById("children").value || 0; let subtotal = a * p.adult + c * p.child; let discount = p.discount; let coupon = document.getElementById("coupon").value.trim().toUpperCase(); if (coupon === "TRAVEL5") discount = Math.min(50, discount + 5); let total = Math.round(subtotal * (1 - discount / 100)); document.getElementById("calcSubtotal").textContent = money(subtotal); document.getElementById("calcDiscount").textContent = discount + "%"; document.getElementById("calcTotal").textContent = money(total); return { a, c, subtotal, discount, total }; }
//     ["adults", "children", "coupon"].forEach(id => document.getElementById(id).addEventListener("input", calc)); start.addEventListener("change", () => { end.min = start.value; if (end.value && end.value <= start.value) end.value = "" }); calc();
//     form.addEventListener("submit", e => { e.preventDefault(); if (!form.reportValidity()) return; if (end.value <= start.value) { alert("End date must be after the start date."); return; } let cost = calc(); let booking = { id: "TRV" + Date.now().toString().slice(-8), name: document.getElementById("fullName").value.trim(), email: document.getElementById("email").value.trim(), mobile: document.getElementById("mobile").value.trim(), packageId: p.id, packageName: p.name, destination: p.destination, start: start.value, end: end.value, adults: cost.a, children: cost.c, rooms: document.getElementById("rooms").value, roomType: document.getElementById("roomType").value, requirements: document.getElementById("requirements").value, total: cost.total, status: "Pending", created: new Date().toISOString() }; let all = getStore("travelBookings"); all.push(booking); setStore("travelBookings", all); document.getElementById("bookingSuccess").innerHTML = `<div class="success"><h3>Booking request submitted!</h3><p>Your Booking ID is <b>${booking.id}</b>. Status: Pending.</p><p>Package: ${booking.packageName}<br>Travel: ${booking.start} to ${booking.end}<br>Total: <b>${money(booking.total)}</b></p><a class="btn btn-primary" href="my-bookings.html">View My Bookings</a> <button class="btn btn-outline" onclick="window.print()">Download / Print Summary</button></div>`; form.classList.add("hidden"); window.scrollTo({ top: 0, behavior: "smooth" }); });
// }

 
function initBooking() {
    const form = document.getElementById("bookingForm");
    if (!form) return;

    const p = packages.find(x => x.id === params.get("id")) || packages[0];

    document.getElementById("selectedPackage").innerHTML =
        `<option value="${p.id}">${p.name} – ${p.destination}</option>`;

    const start = document.getElementById("startDate");
    const end = document.getElementById("endDate");

    const today = new Date().toISOString().split("T")[0];

    start.min = today;
    end.min = today;

    function calc() {
        let a = +document.getElementById("adults").value || 0;
        let c = +document.getElementById("children").value || 0;

        let subtotal = a * p.adult + c * p.child;
        let discount = p.discount;

        const couponField = document.getElementById("coupon");
        let coupon = couponField ? couponField.value.trim().toUpperCase() : "";

        if (coupon === "TRAVEL5") {
            discount = Math.min(50, discount + 5);
        }

        let total = Math.round(subtotal * (1 - discount / 100));

        document.getElementById("calcSubtotal").textContent = money(subtotal);
        document.getElementById("calcDiscount").textContent = discount + "%";
        document.getElementById("calcTotal").textContent = money(total);

        return { a, c, subtotal, discount, total };
    }

    ["adults", "children"].forEach(id => {
        document.getElementById(id).addEventListener("input", calc);
    });

    const couponField = document.getElementById("coupon");
    if (couponField) {
        couponField.addEventListener("input", calc);
    }

    start.addEventListener("change", () => {
        end.min = start.value;

        if (end.value && end.value <= start.value) {
            end.value = "";
        }
    });

    calc();

    form.addEventListener("submit", e => {
        e.preventDefault();

        if (!form.reportValidity()) return;

        if (end.value <= start.value) {
            alert("End date must be after the start date.");
            return;
        }

        let cost = calc();

        let booking = {
            id: "TRV" + Date.now().toString().slice(-8),

            name: document.getElementById("fullName").value.trim(),
            email: document.getElementById("email").value.trim(),
            mobile: document.getElementById("mobile").value.trim(),

            packageId: p.id,
            packageName: p.name,
            destination: p.destination,

            start: start.value,
            end: end.value,

            adults: cost.a,
            children: cost.c,

            rooms: document.getElementById("rooms").value,
            roomType: document.getElementById("roomType").value,

            requirements: document.getElementById("requirements")
                ? document.getElementById("requirements").value
                : "",

            total: cost.total,
            status: "Pending",
            created: new Date().toISOString()
        };

        let all = getStore("travelBookings");

        all.push(booking);

        setStore("travelBookings", all);

        document.getElementById("bookingSuccess").innerHTML = `
            <div class="success">

                <h3>Booking request submitted!</h3>

                <p>
                    Your Booking ID is <b>${booking.id}</b>.
                    Status: <b>Pending</b>.
                </p>

                <hr>

                <h4>Customer Details</h4>

                <p>
                    Customer Name: <b>${booking.name}</b><br>
                    Email Address: <b>${booking.email}</b><br>
                    Mobile Number: <b>${booking.mobile}</b>
                </p>

                <hr>

                <h4>Booking Details</h4>

                <p>
                    Package: <b>${booking.packageName}</b><br>
                    Destination: <b>${booking.destination}</b><br>
                    Travel Start: ${booking.start}<br>
                    Travel End: ${booking.end}<br>
                    Adults: ${booking.adults}<br>
                    Children: ${booking.children}<br>
                    Rooms: ${booking.rooms}<br>
                    Room Type: ${booking.roomType}<br>
                    Total Amount: <b>${money(booking.total)}</b>
                </p>

                <a class="btn btn-primary" href="my-bookings.html">
                    View My Bookings
                </a>

                <button class="btn btn-outline" onclick="window.print()">
                    Download / Print Summary
                </button>

            </div>
        `;

        form.classList.add("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
 


function initMyBookings() { const root = document.getElementById("myBookingList"); if (!root) return; const search = document.getElementById("bookingSearch"), status = document.getElementById("bookingStatus"); function render() { let data = getStore("travelBookings"); if (search.value) data = data.filter(b => b.id.toLowerCase().includes(search.value.toLowerCase())); if (status.value !== "All") data = data.filter(b => b.status === status.value); root.innerHTML = data.length ? `<div class="table-wrap"><table><thead><tr><th>Booking ID</th><th>Package</th><th>Travel Dates</th><th>Travellers</th><th>Total</th><th>Status</th></tr></thead><tbody>${data.map(b => `<tr><td><b>${b.id}</b></td><td>${b.packageName}<br><small>${b.destination}</small></td><td>${b.start}<br>${b.end}</td><td>${b.adults} Adult(s), ${b.children} Child(ren)</td><td>${money(b.total)}</td><td><span class="pill ${b.status}">${b.status}</span></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">No bookings found yet. <a href="packages.html">Explore packages</a>.</div>` } [search, status].forEach(x => x.addEventListener("input", render)); render(); }
function initContact() {
    const f = document.getElementById("contactForm");
    if (!f) return;

    f.addEventListener("submit", e => {
        e.preventDefault();

        if (!f.reportValidity()) return;

        let enquiry = {
            id: "ENQ" + Date.now(),
            name: document.getElementById("cName").value.trim(),
            email: document.getElementById("cEmail").value.trim(),
            mobile: document.getElementById("cMobile").value.trim(),
            subject: document.getElementById("cSubject").value.trim(),
            category: document.getElementById("cCategory").value,
            message: document.getElementById("cMessage").value.trim(),
            status: "New"
        };

        let enquiries = getStore("customerEnquiries");
        enquiries.push(enquiry);
        setStore("customerEnquiries", enquiries);

        let whatsappMessage =
            `New Customer Enquiry\n\n` +
            `Name: ${enquiry.name}\n` +
            `Email: ${enquiry.email}\n` +
            `Mobile: ${enquiry.mobile}\n` +
            `Subject: ${enquiry.subject}\n` +
            `Category: ${enquiry.category}\n` +
            `Message: ${enquiry.message}`;

        let whatsappURL =
            "https://wa.me/919527082408?text=" +
            encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");

        document.getElementById("contactResult").innerHTML =
            '<div class="success">Enquiry saved! WhatsApp opened with your enquiry details. Please press Send on WhatsApp.</div>';

        f.reset();
    });
}
function initLogin() { const f = document.getElementById("loginForm"); if (!f) return; f.addEventListener("submit", e => { e.preventDefault(); let u = document.getElementById("username").value, p = document.getElementById("password").value; if (u === "admin" && p === "admin") { localStorage.setItem("currentUser", "admin"); location.href = "admin.html" } else document.getElementById("loginError").textContent = "Invalid demo credentials. Try admin / admin."; }); }
function initAdmin() {
    const root = document.getElementById("adminContent"); if (!root) return; if (localStorage.getItem("currentUser") !== "admin") { root.innerHTML = '<div class="empty">Please <a href="login.html">log in</a> as administrator.</div>'; return; } function render() {
        let bookings = getStore("travelBookings"), enq = getStore("customerEnquiries"), custom = getStore("travelPackages"); let all = [...packages, ...custom]; root.innerHTML = `<div class="stats"><div class="stat"><strong>${all.length}</strong><span>Tour Packages</span></div><div class="stat"><strong>${destinations.length}</strong><span>Destinations</span></div><div class="stat"><strong>${bookings.length}</strong><span>Booking Requests</span></div><div class="stat"><strong>${bookings.filter(b => b.status === "Pending").length}</strong><span>Pending Bookings</span></div></div><div class="section" style="padding:30px 0"><div class="section-head"><div><div class="section-kicker">Operations</div><h2>Booking Management</h2></div><button class="btn btn-outline" id="exportCsv">Export bookings CSV</button></div><div class="table-wrap"><table><thead><tr><th>Booking ID</th><th>Customer</th><th>Package</th><th>Amount</th><th>Status</th><th>Update</th></tr></thead><tbody>${bookings.map(b => `<tr><td>${b.id}</td><td>${b.name}<br><small>${b.mobile}</small></td><td>${b.packageName}</td><td>${money(b.total)}</td><td><span class="pill ${b.status}">${b.status}</span></td><td><select data-booking="${b.id}" class="statusChange"><option ${b.status === "Pending" ? "selected" : ""}>Pending</option><option ${b.status === "Confirmed" ? "selected" : ""}>Confirmed</option><option ${b.status === "Cancelled" ? "selected" : ""}>Cancelled</option><option ${b.status === "Completed" ? "selected" : ""}>Completed</option></select></td></tr>`).join("") || '<tr><td colspan="6">No booking requests yet.</td></tr>'}</tbody></table></div></div><div class="section" style="padding:15px 0"><h2>Customer Enquiries (${enq.length})</h2><div class="table-wrap"><table><thead><tr><th>Name</th><th>Contact</th><th>Subject</th><th>Message</th><th>Status</th></tr></thead><tbody>${enq.map(x => `<tr><td>${x.name}</td><td>${x.email}<br>${x.mobile}</td><td>${x.subject}</td><td>${x.message}</td><td>${x.status}</td></tr>`).join("") || '<tr><td colspan="5">No enquiries yet.</td></tr>'}</tbody></table></div></div><div class="notice">Demo admin dashboard: bookings and enquiries are stored in this browser's LocalStorage only.</div>`;
        root.querySelectorAll(".statusChange").forEach(s => s.addEventListener("change", () => { let arr = getStore("travelBookings"); let b = arr.find(x => x.id === s.dataset.booking); if (b) { b.status = s.value; setStore("travelBookings", arr); render(); } }));
        document.getElementById("exportCsv")?.addEventListener("click", () => { let rows = [["Booking ID", "Customer", "Email", "Package", "Destination", "Start", "End", "Adults", "Children", "Total", "Status"], ...bookings.map(b => [b.id, b.name, b.email, b.packageName, b.destination, b.start, b.end, b.adults, b.children, b.total, b.status])]; let csv = rows.map(r => r.map(v => '"' + String(v ?? "").replaceAll('"', '""') + '"').join(",")).join("\n"); let a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = "travel-bookings.csv"; a.click(); URL.revokeObjectURL(a.href); });
    }
    render(); document.getElementById("logoutBtn")?.addEventListener("click", () => { localStorage.removeItem("currentUser"); location.href = "login.html" });
}
document.addEventListener("DOMContentLoaded", () => { shell(); initHome(); initDestinations(); initPackages(); initDetails(); initBooking(); initMyBookings(); initContact(); initLogin(); initAdmin(); });
