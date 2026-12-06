/* =================================
   APP POPUPS
================================= */

const appModal = document.getElementById("app-modal");
const modalBody = document.getElementById("modal-body");

const appDetails = {
    nimbo: {
        title: "Nimbo",
        icon: "assets/icons/nimbo.png",
        description: "Simple, fast file sharing between your devices.",
        features: [],
        screenshots: [
            "assets/screenshots/nimbo-main.webp"
        ],
        storeUrl: "https://snapcraft.io/nimbo",
        storeBadge: true
    },
    apriselle: {
        title: "Apriselle",
        icon: "assets/icons/apriselle.png",
        description: "A thoughtful streaming experience for Roku.",
        features: [],
        screenshots: [
            "assets/screenshots/apriselle-main.webp"
        ],
        storeUrl: "https://channelstore.roku.com/details/109d4e1a5704ed993052b0266da4df76:d3db6005dba5c31cc9a44796248e07d2/apriselle"
    },
    keyness: {
        title: "Keyness",
        icon: "assets/icons/keyness.webp",
        description: "Visual notifications when Caps Lock or Num Lock changes state.",
        features: [
            "Caps Lock and Num Lock notifications",
            "Native GNOME Shell integration",
            "Lightweight and runs locally",
            "Ubuntu 26.04 LTS and GNOME Shell 50"
        ],
        screenshots: [
            "assets/screenshots/Screenshot From 2026-12-06 01-19-27.png",
            "assets/screenshots/Screenshot From 2026-12-06 01-19-40.png"
        ],
        aptInstructions: [
            "sudo install -d -m 0755 /etc/apt/keyrings",
            'curl -fsSL https://udu-studio.github.io/apt.udu.software/udu-studio-archive-keyring.gpg | sudo tee /etc/apt/keyrings/udu-studio-archive-keyring.gpg > /dev/null',
            'echo "deb [arch=amd64 signed-by=/etc/apt/keyrings/udu-studio-archive-keyring.gpg] https://udu-studio.github.io/apt.udu.software stable main" | sudo tee /etc/apt/sources.list.d/udu-studio.list',
            "sudo apt update",
            "sudo apt install keyness"
        ].join("\n"),
        debUrl: "https://udu-studio.github.io/apt.udu.software/pool/main/k/keyness/keyness_0.1.1_all.deb"
    }
};

function openAppModal(appName) {
    const app = appDetails[appName];
    if (!app) return;

    modalBody.innerHTML = `
        <div class="modal-app-header">
            <img src="${app.icon}" alt="${app.title} icon">
            <h2 id="modal-title">${app.title}</h2>
        </div>
        <p>${app.description}</p>
        ${app.features.length ? `
            <ul>
                ${app.features.map(feature => `<li>${feature}</li>`).join("")}
            </ul>
        ` : ""}
        ${app.screenshots ? `
            <div class="modal-screenshots ${["nimbo", "apriselle"].includes(appName) ? "modal-screenshots-single" : ""}">
                ${app.screenshots.map((src, index) => `
                    <img src="${src}" alt="${app.title} screenshot ${index + 1}">
                `).join("")}
            </div>
        ` : ""}
        ${app.aptInstructions ? `
            <section class="modal-install">
                <h3>Install with APT</h3>
                <p>Add the UDU Studio repository and install Keyness:</p>
                <pre><code>${app.aptInstructions}</code></pre>
                <div class="modal-install-actions">
                    <button class="app-store-link copy-install-command" type="button">
                        Copy commands
                    </button>
                    <a class="app-store-link" href="${app.debUrl}">
                        Download .deb <span>↓</span>
                    </a>
                </div>
            </section>
        ` : ""}
        ${app.storeBadge ? `
            <a class="app-store-badge" href="${app.storeUrl}" target="_blank" rel="noopener noreferrer">
                <img src="https://snapcraft.io/en/dark/install.svg" alt="Get it from the Snap Store">
            </a>
        ` : app.storeUrl ? `
            <a class="app-store-link" href="${app.storeUrl}" target="_blank" rel="noopener noreferrer">
                Find on Roku <span>→</span>
            </a>
        ` : ""}
    `;

    const copyButton = modalBody.querySelector(".copy-install-command");

    if (copyButton) {
        copyButton.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(app.aptInstructions);
                copyButton.textContent = "Copied!";
            } catch (error) {
                copyButton.textContent = "Copy failed";
            }
        });
    }

    appModal.classList.add("active");
    appModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeAppModal() {
    appModal.classList.remove("active");
    appModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

document.querySelectorAll(".app-item[data-app]").forEach(card => {
    card.addEventListener("click", () => {
        openAppModal(card.dataset.app);
    });
});

appModal.querySelectorAll("[data-close-modal]").forEach(element => {
    element.addEventListener("click", closeAppModal);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && appModal.classList.contains("active")) {
        closeAppModal();
    }
});
