// Simple arrays you can edit
const majorOrders = [
  { title: "Defend Drop Zone", priority: "High" },
  { title: "Escort Convoy", priority: "Medium" },
  { title: "Eliminate Threat", priority: "Critical" }
];

const weapons = [
  { name: "Laser Rifle" },
  { name: "Grenade Launcher" },
  { name: "Plasma Cannon" },
  { name: "Railgun" },
  { name: "Shotgun" },
  { name: "Sniper Rifle" },
  { name: "Flamethrower" },
  { name: "Auto Carbine" }
];
const armor = [
  { name: "Titan Suit" },
  { name: "Scout Vest" },
  { name: "Juggernaut Armor" },
  { name: "Recon Cloak" },
  { name: "Hazard Suit" },
  { name: "Shock Absorber Rig" },
  { name: "Stealth Mesh" },
  { name: "Heavy Plating" }
];
const strategem = [
  { name: "Orbital Strike" },
  { name: "Supply Drop" },
  { name: "Eagle Airstrike" },
  { name: "Sentry Turret" },
  { name: "Resupply Beacon" },
  { name: "EMP Blast" },
  { name: "Reinforcement Beacon" },
  { name: "Minefield Deployment" }
];
const upgrades = [
  { name: "Shield Boost" },
  { name: "Ammo Efficiency" },
  { name: "Sprint Module" },
  { name: "Thermal Vision" },
  { name: "Reload Accelerator" },
  { name: "Damage Amplifier" },
  { name: "Health Regen" },
  { name: "Targeting Assist" }
];

// Helpers
function createCard(title, text) {
  const d = document.createElement("div");
  d.className = "order-card";
  d.innerHTML = `<strong>${title}</strong><div>${text || ""}</div>`;
  return d;
}

// Populate major orders on Home
function populateOrders() {
  const container = document.getElementById("ordersContainer");
  container.innerHTML = "";
  majorOrders.forEach(o => container.appendChild(createCard(o.title, o.priority)));
}

// Populate gear list with a given array
function populateGear(arr) {
  const list = document.getElementById("gearList");
  list.innerHTML = "";
  arr.forEach(item => {
    const d = document.createElement("div");
    d.className = "gear-card";
    d.innerHTML = `<strong>${item.name}</strong>`;
    list.appendChild(d);
  });
}

// Show only one section
function showSection(id) {
  document.querySelectorAll(".tab-pane").forEach(s => {
    s.style.display = s.id === id ? "block" : "none";
  });
}

// Top nav and aside links
document.querySelectorAll(".top-nav .nav-btn").forEach(b => {
  b.addEventListener("click", () => {
    const t = b.getAttribute("data-target");
    showSection(t);
    if (t === "gear") populateGear([...weapons, ...armor, ...strategem, ...upgrades]);
  });
});
document.querySelectorAll(".site-aside a").forEach(a => {
  a.addEventListener("click", e => {
    e.preventDefault();
    const t = a.getAttribute("data-target");
    showSection(t);
    if (t === "gear") populateGear([...weapons, ...armor, ...strategem, ...upgrades]);
  });
});

// Bottom buttons
document.querySelector(".bottom-btn.weapons").addEventListener("click", () => { 
    showSection("gear"); 
    populateGear(weapons); 
});

document.querySelector(".bottom-btn.armor").addEventListener("click", () => { 
    showSection("gear"); 
    populateGear(armor); 
});
document.querySelector(".bottom-btn.strategem").addEventListener("click", () => { 
    showSection("gear"); 
    populateGear(strategem); 
});
document.querySelector(".bottom-btn.upgrades").addEventListener("click", () => { 
    showSection("gear"); 
    populateGear(upgrades); 
});

// Initial page setup
populateOrders();
showSection("home");

/* Theme toggle: insert/remove a stylesheet link at end of <head> */
(function() {
  const THEME_LINK_ID = 'theme-stylesheet';
  const THEME_HREF = 'css/theme-override.css';
  const toggle = document.getElementById('theme-toggle');

  function isThemeActive() {
    return !!document.getElementById(THEME_LINK_ID);
  }

  function applyTheme() {
    if (isThemeActive()) return; // already applied
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = THEME_HREF;
    link.id = THEME_LINK_ID;
    // Error handling: remove link if it fails to load
    link.onerror = () => {
      console.error('Theme failed to load:', THEME_HREF);
      link.remove();
      // keep UI consistent
      if (toggle) toggle.setAttribute('aria-pressed', 'false');
    };
    link.onload = () => {
      if (toggle) toggle.setAttribute('aria-pressed', 'true');
      console.info('Theme applied');
    };
    document.head.appendChild(link);
    try { localStorage.setItem('themeActive', '1'); } catch (e) { /* ignore storage errors */ }
  }

  function removeTheme() {
    const link = document.getElementById(THEME_LINK_ID);
    if (link) link.remove();
    if (toggle) toggle.setAttribute('aria-pressed', 'false');
    try { localStorage.removeItem('themeActive'); } catch (e) { }
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      if (isThemeActive()) removeTheme(); else applyTheme();
    });
  }

  // Restore selection across reloads
  if (localStorage.getItem('themeActive')) {
    // apply after short delay in case other resources still loading
    window.addEventListener('load', () => { applyTheme(); });
  }
})();