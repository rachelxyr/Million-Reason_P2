// Switches between light and dark mode.
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", goDark);
});

// Creates a floral card.
function cardHTML(item) {
    return `
    <div class="col-12 md:col-6 lg:col-3">
        <article class="card h-100 flower-card">
        <img src="${item.image}" alt="${item.alt}" class="card-img-top flower-image w-100 object-fit-cover">
            <div class="card-body d-flex flex-column">
                <p class="section-label">${item.category}</p>
                <h3 class="card-title">${item.title}</h3>
                <p class="card-text">${item.description}</p>
                <div class="card-actions mt-auto">
                    <a class="btn-solid theme-primary" href="detail.html#${item.id}" aria-label="Details for ${item.title}">Details</a>
                    <button type="button" class="btn-subtle theme-secondary save-btn" data-id="${item.id}" aria-pressed="false" aria-label="Save ${item.title}">Save</button>
                </div>
            </div>
        </article>
    </div>`;
}

// Displays floral cards.
const flowerList = document.querySelector("#flowerList");

if (flowerList) {
    flowerList.innerHTML = items.map(cardHTML).join("");
    const savedIds = [];
    const savedCount = document.querySelector("#savedCount");

    // Toggles saved items and updates the saved count.
    flowerList.addEventListener("click", event => {
        const btn = event.target.closest(".save-btn");
        if (!btn) return;

        const id = Number(btn.dataset.id);
        const isSaved = btn.classList.toggle("is-saved");
        btn.textContent = isSaved ? "Saved" : "Save";
        btn.setAttribute("aria-pressed", isSaved);

        if (isSaved) {
            savedIds.push(id);
        } else {
            savedIds.splice(savedIds.indexOf(id), 1);
        }

        savedCount.textContent = savedIds.length;
    });
}

const detailTitle = document.querySelector("#detailTitle");

// Shows the selected flower.
function showDetail() {
    let selected = items[5];

    for (const item of items) {
        if (window.location.hash === "#" + item.id) {
            selected = item;
        }
    }

    detailTitle.textContent = selected.id === 6 ? "Event Florals" : selected.title;
    document.querySelector("#detailLead").textContent = selected.description;

    const detailImage = document.querySelector("#detailImage");
    detailImage.setAttribute("src", selected.image);
    detailImage.setAttribute("alt", selected.alt);

    document.querySelector("#detailApproach").textContent = selected.approach;
    document.querySelector("#detailOutcome").textContent = "The finished arrangement brings together " + selected.palette + " tones for a thoughtful floral design.";
    document.querySelector("#detailCategory").textContent = selected.category;
    document.querySelector("#detailPalette").textContent = selected.palette;
    document.querySelector("#detailOccasion").textContent = selected.occasion;
}

if (detailTitle) {
    showDetail();
    window.addEventListener("hashchange", showDetail);

    const moreBtn = document.querySelector("#moreBtn");
    const moreText = document.querySelector("#moreText");

    // Shows or hides extra details.
    moreBtn.addEventListener("click", () => {
        const isHidden = moreText.classList.toggle("d-none");
        moreBtn.textContent = isHidden ? "Read more" : "Show less";
        moreBtn.setAttribute("aria-expanded", !isHidden);
    });
}

const message = document.querySelector("#message");

if (message) {
    const charCount = document.querySelector("#charCount");
    const form = document.querySelector("#contactForm");

    // Updates the character count.
    message.addEventListener("input", () => {
        charCount.textContent = message.value.length + " / 500 characters";
    });

    // Handles form submission.
    form.addEventListener("submit", event => {
        event.preventDefault();
        document.querySelector("#formStatus").textContent = "Thank you for your inquiry!";
    });
}