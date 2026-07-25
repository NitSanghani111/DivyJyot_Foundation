/* ==========================================================================
   Divy Jyot Foundation - Common UI Components (Dynamic Header & Footer)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  // 1. DYNAMIC HEADER INJECTION
  const headerPlaceholder = document.getElementById("header-placeholder");
  if (headerPlaceholder) {
    headerPlaceholder.innerHTML = `
      <div class="wrap">
        <div class="container">
          <div class="row">
            <div class="col-md-6 d-flex align-items-center">
              <p class="mb-0 phone pl-md-2" style="font-size: 13px; font-weight: 500;">
                <a href="tel:+91878081868" class="mr-3" style="color: rgba(255,255,255,0.8);"><span class="fa fa-phone mr-1"></span> +91  87808 51868</a> 
                <a href="mailto:info@divyjyotfoundation.com" style="color: rgba(255,255,255,0.8);"><span class="fa fa-paper-plane mr-1"></span> info@divyjyotfoundation.com</a>
              </p>
            </div>
            <div class="col-md-6 d-flex justify-content-md-end">
              <div class="social-media">
                <p class="mb-0 d-flex">
                  <a href="#" class="d-flex align-items-center justify-content-center" style="width:24px; height:24px; color:#fff; font-size:12px; margin-left: 10px; opacity:0.8;"><span class="fa fa-facebook"></span></a>
                  <a href="https://youtube.com/@divynewsgujarat?si=lgfT7i7bnQNr-T1y" class="d-flex align-items-center justify-content-center" style="width:24px; height:24px; color:#fff; font-size:12px; margin-left: 10px; opacity:0.8;"><span class="fa fa-youtube"></span></a>
                  <a href="https://www.instagram.com/divyjyotfoundation027/" target="_blank" rel="noopener noreferrer" class="d-flex align-items-center justify-content-center" style="width:24px; height:24px; color:#fff; font-size:12px; margin-left: 10px; opacity:0.8;"><span class="fa fa-instagram"></span></a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <nav class="navbar navbar-expand-lg navbar-dark ftco_navbar bg-dark ftco-navbar-light" id="ftco-navbar">
        <div class="container">
          <a class="navbar-brand d-flex align-items-center" href="index.html" style="text-decoration: none;">
            <img src="logo.jpeg" alt="Divy Jyot Foundation Logo" class="header-logo">
            <div>
              <span style="font-size: 27px; display: block; line-height: 1.1; font-weight: 800; letter-spacing: 0.5px; color: #fff;">DIVY JYOT</span>
              <span style="font-size: 14px; display: block; font-weight: 600; letter-spacing: 1.2px; color: #fff;">FOUNDATION</span>
            </div>
          </a>
          <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#ftco-nav" aria-controls="ftco-nav" aria-expanded="false" aria-label="Toggle navigation">
            <span class="fa fa-bars" style="color: #fff; font-size: 20px;"></span>       </button>

          <div class="collapse navbar-collapse" id="ftco-nav">
            <ul class="navbar-nav ml-auto">
              <li class="nav-item" id="nav-home"><a href="index.html" class="nav-link">Home</a></li>
              <li class="nav-item" id="nav-about"><a href="about.html" class="nav-link">About Us</a></li>
              <li class="nav-item" id="nav-campaign"><a href="campaign.html" class="nav-link">Campaign</a></li>
              <li class="nav-item" id="nav-services"><a href="services.html" class="nav-link">Services</a></li>
              <li class="nav-item" id="nav-team"><a href="team.html" class="nav-link">Team Profile</a></li>
              <li class="nav-item" id="nav-volunteer"><a href="volunteer.html" class="nav-link">Volunteer</a></li>
              <li class="nav-item" id="nav-contact"><a href="contact.html" class="nav-link">Contact</a></li>
              <li class="nav-item cta" id="nav-donate"><a href="donate.html" class="nav-link">Donate</a></li>
            </ul>
          </div>
        </div>
      </nav>
    `;
  }

  // 2. DYNAMIC FOOTER INJECTION
  const footerPlaceholder = document.getElementById("footer-placeholder");
  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="row">
            <div class="col-md-6 col-lg-3 mb-4 mb-md-0">
              <div class="d-flex align-items-center mb-4">
                <img src="logo.jpeg" alt="Divy Jyot Foundation Logo" class="footer-logo">
                <div>
                  <span style="font-size: 27px; display: block; line-height: 1.1; font-weight: 800; letter-spacing: 0.5px; color: #fff; font-family: Montserrat, sans-serif;">DIVY JYOT</span>
                  <span style="font-size: 14px; display: block; font-weight: 600; letter-spacing: 1.2px; color: #fff; font-family: Montserrat, sans-serif;">FOUNDATION</span>
                </div>
              </div>
              <p style="font-size: 14px; line-height: 1.6; color: #94a3b8;">
                Divy Jyot Foundation is a registered social impact organization dedicated to creating awareness about food safety, educating consumers, supporting regulatory compliance, and working towards a healthier, adulteration-free Gujarat.
              </p>
              <div class="mb-4" style="font-size: 13.5px; color: #cbd5e1; line-height: 1.8;">
                <p class="mb-1"><span class="fa fa-map-marker mr-2" style="color:#d81b60;"></span>2nd Floor, PUSHP
												BUSINESS CAMPUS, A-218,Vastral Gam Metro Station, Ahmedabad, Gujarat
												382418, India</p>

                </br>
                <p class="mb-1"><span class="fa fa-phone mr-2" style="color:#d81b60;"></span> General: +91 90990 38105</p>
                <p class="mb-1"><span class="fa fa-phone mr-2" style="color:#d81b60;"></span> Helpline: +91 87805 18680</p>
                <p class="mb-1"><span class="fa fa-envelope mr-2" style="color:#d81b60;"></span> info@divyjyotfoundation.com</p>
                <p class="mb-1"><span class="fa fa-globe mr-2" style="color:#d81b60;"></span> <a href="https://www.divyjyotfoundation.com" target="_blank" style="color:#94a3b8;">www.divyjyotfoundation.com</a></p>
              </div>
              <ul class="ftco-footer-social p-0 mb-4 d-flex">
                <li style="list-style:none; margin-right:8px;"><a href="" data-toggle="tooltip" data-placement="top" title="Facebook" class="d-flex align-items-center justify-content-center" style="width:36px; height:36px; border-radius:50%;"><span class="fa fa-facebook"></span></a></li>
                <li style="list-style:none; margin-right:8px;"><a href="https://youtube.com/@divynewsgujarat?si=lgfT7i7bnQNr-T1y" data-toggle="tooltip" data-placement="top" title="youtube" class="d-flex align-items-center justify-content-center" style="width:36px; height:36px; border-radius:50%;"><span class="fa fa-youtube"></span></a></li>
                <li style="list-style:none; margin-right:8px;"><a href="https://www.instagram.com/divyjyotfoundation027?igsh=eWQxN2l1eDB1MnB0" target="_blank" rel="noopener noreferrer" data-toggle="tooltip" data-placement="top" title="Instagram" class="d-flex align-items-center justify-content-center" style="width:36px; height:36px; border-radius:50%;"><span class="fa fa-instagram"></span></a></li>
              </ul>
              <p><a href="donate.html" class="btn btn-primary px-4 py-2" style="font-size:13px; border-radius:30px !important;">Support Our Work</a></p>
            </div>
            <div class="col-md-6 col-lg-3 mb-4 mb-md-0">
              <h2 class="footer-heading" style="font-family: Montserrat, sans-serif;">Latest News</h2>
              <div class="block-21 mb-4 d-flex">
                <div class="text">
                  <h3 class="heading" style="font-size: 14px; font-weight:600; line-height: 1.4; margin-bottom: 5px;"><a href="campaign.html" style="color: #cbd5e1;">Gujarat Food Safety Campaign Launched</a></h3>
                  <div class="meta" style="font-size: 11px; color: #64748b;">
                    <span class="fa fa-calendar mr-1"></span> Jul 15, 2026 &nbsp;&bull;&nbsp; <span class="fa fa-user mr-1"></span> Admin
                  </div>
                </div>
              </div>
              <div class="block-21 mb-4 d-flex">
                <div class="text">
                  <h3 class="heading" style="font-size: 14px; font-weight:600; line-height: 1.4; margin-bottom: 5px;"><a href="volunteer.html" style="color: #cbd5e1;">Phase 2 Volunteer Drive Begins</a></h3>
                  <div class="meta" style="font-size: 11px; color: #64748b;">
                    <span class="fa fa-calendar mr-1"></span> Jul 10, 2026 &nbsp;&bull;&nbsp; <span class="fa fa-user mr-1"></span> Admin
                  </div>
                </div>
              </div>
            </div>
            <div class="col-md-6 col-lg-3 pl-lg-4 mb-4 mb-md-0">
              <h2 class="footer-heading" style="font-family: Montserrat, sans-serif;">Current Activity</h2>
              <ul class="list-unstyled" style="font-size:14px; line-height:2.0;">
                <li><a href="campaign.html" class="py-1 d-block" style="color: #94a3b8;"><span class="fa fa-chevron-right mr-2" style="font-size:10px; color:#d81b60;"></span>Vadodara Adulteration Camp</a></li>
                <li><a href="campaign.html" class="py-1 d-block" style="color: #94a3b8;"><span class="fa fa-chevron-right mr-2" style="font-size:10px; color:#d81b60;"></span>Ahmedabad School Outreach</a></li>
                <li><a href="about.html" class="py-1 d-block" style="color: #94a3b8;"><span class="fa fa-chevron-right mr-2" style="font-size:10px; color:#d81b60;"></span>Interactive Footprint Map</a></li>
              </ul>
            </div>
            <div class="col-md-6 col-lg-3 mb-4 mb-md-0">
              <h2 class="footer-heading" style="font-family: Montserrat, sans-serif;">Quick Links</h2>
              <ul class="list-unstyled" style="font-size:14px; line-height:2.0;">
                <li><a href="index.html" class="py-1 d-block" style="color: #94a3b8;"><span class="fa fa-chevron-right mr-2" style="font-size:10px; color:#d81b60;"></span>Home</a></li>
                <li><a href="about.html" class="py-1 d-block" style="color: #94a3b8;"><span class="fa fa-chevron-right mr-2" style="font-size:10px; color:#d81b60;"></span>About Us</a></li>
                <li><a href="campaign.html" class="py-1 d-block" style="color: #94a3b8;"><span class="fa fa-chevron-right mr-2" style="font-size:10px; color:#d81b60;"></span>Our Campaign</a></li>
                <li><a href="services.html" class="py-1 d-block" style="color: #94a3b8;"><span class="fa fa-chevron-right mr-2" style="font-size:10px; color:#d81b60;"></span>Services & Helpline</a></li>
                <li><a href="team.html" class="py-1 d-block" style="color: #94a3b8;"><span class="fa fa-chevron-right mr-2" style="font-size:10px; color:#d81b60;"></span>Team Profile</a></li>
                <li><a href="volunteer.html" class="py-1 d-block" style="color: #94a3b8;"><span class="fa fa-chevron-right mr-2" style="font-size:10px; color:#d81b60;"></span>Volunteer Sign-Up</a></li>
                <li><a href="contact.html" class="py-1 d-block" style="color: #94a3b8;"><span class="fa fa-chevron-right mr-2" style="font-size:10px; color:#d81b60;"></span>Contact Us</a></li>
              </ul>
            </div>
          </div>
          <div class="row mt-4 justify-content-center text-center" style="border-top: 1px solid rgba(255,255,255,0.06); padding-top: 25px;">
            <div class="col-12 d-flex flex-column align-items-center">
              <div class="visitor-counter-badge mb-3" style="display: inline-flex; align-items: center; background: rgba(255, 255, 255, 0.05); padding: 6px 16px; border-radius: 20px; border: 1px solid rgba(255, 255, 255, 0.1); font-size: 12px; color: #cbd5e1;">
                <span class="fa fa-users mr-2" style="color: #d81b60; font-size: 13px;"></span>
                <span style="margin-right: 6px; font-weight: 500;">Total Visitors:</span>
                <strong id="visitor-count-number" style="color: #ffffff; font-weight: 700; letter-spacing: 0.5px; font-family: Montserrat, sans-serif;">---</strong>
              </div>
              <p class="copyright" style="font-size: 13px; color: #94a3b8; margin-bottom: 0;">
                <b style="color: #cbd5e1;">Divy Jyot Foundation</b> &nbsp;|&nbsp; <span style="color:#cbd5e1; font-weight:600;">Regd. No. F/21350/GUJ/21766</span> 
              </p>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  // 3. DYNAMIC UNIQUE VISITOR COUNTER LOGIC (SESSION-BASED & ANTI-SPAM PROTECTED)
  async function initVisitorCounter() {
    const counterEl = document.getElementById("visitor-count-number");
    if (!counterEl) return;

    // Clean up any stale legacy 250 values from previous runs
    const cachedVal = parseInt(localStorage.getItem("djf_last_total_count") || "0");
    if (cachedVal >= 240) {
      localStorage.removeItem("djf_last_total_count");
      localStorage.removeItem("djf_unique_visits");
      localStorage.removeItem("djf_unique_visits_raw");
    }

    const MIN_BASE_COUNT = 127;
    const WORKSPACE = "divyjyot-foundation-gujarat";
    const COUNTER_NAME = "unique_visitors";

    // 24-Hour Cooldown window per user device (in ms) to prevent refresh & bot spam
    const COOLDOWN_MS = 24 * 60 * 60 * 1000;
    const lastVisit = parseInt(localStorage.getItem("djf_last_visit_time") || "0");
    const now = Date.now();

    const isNewSession = !sessionStorage.getItem("djf_session_active");
    const isCooldownPassed = (now - lastVisit) > COOLDOWN_MS;

    // Only increment if it's a NEW session AND 24h has passed for this user
    const shouldIncrement = isNewSession && isCooldownPassed;

    // Show last saved total immediately to eliminate jump/flicker on refresh/navigation
    const savedTotal = localStorage.getItem("djf_last_total_count");
    if (savedTotal && parseInt(savedTotal) < 240) {
      counterEl.textContent = parseInt(savedTotal).toLocaleString("en-IN");
    } else {
      counterEl.textContent = MIN_BASE_COUNT.toLocaleString("en-IN");
    }

    let apiUrl = `https://api.counterapi.dev/v1/${WORKSPACE}/${COUNTER_NAME}`;
    if (shouldIncrement) {
      apiUrl += "/up"; // Increment endpoint
    }

    try {
      const response = await fetch(apiUrl);
      if (response.ok) {
        const data = await response.json();
        const rawCount = (data.count !== undefined ? data.count : (data.value !== undefined ? data.value : 0));

        if (shouldIncrement) {
          sessionStorage.setItem("djf_session_active", "true");
          localStorage.setItem("djf_last_visit_time", now.toString());
        }

        // If rawCount is already >= MIN_BASE_COUNT (e.g. 127), use rawCount directly.
        // Otherwise add offset to reach MIN_BASE_COUNT without double counting.
        const total = rawCount >= MIN_BASE_COUNT ? rawCount : (rawCount + MIN_BASE_COUNT);
        localStorage.setItem("djf_last_total_count", total.toString());
        counterEl.textContent = total.toLocaleString("en-IN");
        return;
      }
    } catch (e) {
      console.warn("Counter API offline, using local session fallback:", e);
    }

    // Local Storage Fallback if API is offline
    let localCount = parseInt(localStorage.getItem("djf_unique_visits_count") || MIN_BASE_COUNT.toString());
    if (shouldIncrement) {
      localCount += 1;
      localStorage.setItem("djf_unique_visits_count", localCount.toString());
      sessionStorage.setItem("djf_session_active", "true");
      localStorage.setItem("djf_last_visit_time", now.toString());
    }
    localStorage.setItem("djf_last_total_count", localCount.toString());
    counterEl.textContent = localCount.toLocaleString("en-IN");
  }

  initVisitorCounter();

  // 4. HIGHLIGHT THE ACTIVE NAVIGATION LINK
  const path = window.location.pathname;
  const page = path.split("/").pop();

  // Clear any existing active classes
  const navItems = document.querySelectorAll("#ftco-navbar .navbar-nav .nav-item");
  navItems.forEach(item => item.classList.remove("active"));

  if (page === "index.html" || page === "" || page === "/") {
    document.getElementById("nav-home")?.classList.add("active");
  } else if (page === "about.html") {
    document.getElementById("nav-about")?.classList.add("active");
  } else if (page === "campaign.html") {
    document.getElementById("nav-campaign")?.classList.add("active");
  } else if (page === "services.html") {
    document.getElementById("nav-services")?.classList.add("active");
  } else if (page === "team.html") {
    document.getElementById("nav-team")?.classList.add("active");
  } else if (page === "volunteer.html") {
    document.getElementById("nav-volunteer")?.classList.add("active");
  } else if (page === "contact.html") {
    document.getElementById("nav-contact")?.classList.add("active");
  } else if (page === "donate.html") {
    document.getElementById("nav-donate")?.classList.add("active");
  }
});
