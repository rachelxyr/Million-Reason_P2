const themeBtn = document.querySelector("#themeBtn");
//switches from light and dark mode
themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme",goDark ? "dark" : "light");
    themeBtn.textContent = goDark? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", goDark);
});

//creates card 
function cardHTML(item) {
    return `
    <div class= "col-12 md:col-6 lg:col-3">
        <article class= "card h-100 flower-card">
        <img src="${item.image}" alt="${item.alt}" class="card-img-top flower-image">
            <div class= "card-body d-flex flex-column">
                <p class="section-label">${item.category}</p>
                <h3 class="card-title"> ${item.title}</h3>
                <p class="card-text">${item.description}></p>
                <div class="card-actions mt-auto">
                    <a class="btn-solid theme-primary" href="detail.html#${item.id}" aria-label="Details for ${item.title}">Details</a>
                    <button type="button" class="btn-subtle theme-secondary save-btn" data-id="${item.id}" aria-pressed="false" aria-label="Save ${item.title}">Save</button>
                </div>
            </div>
        </article>    
    </div>`;
}
//displays menu cards
const flowerList = document.querySelector("#flowerList");

if(flowerList){
flowerList.innerHTML = items.map(cardHTML).join("");
const savedIds = [];
const savedCount = document.querySelector("#savedCount");

//toggles saved items and updates save count
flowerList.addEventListener("click", event => {
    const btn = event.target.closest(".save-btn");
    if (!btn) return;

    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");
    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);

    if (isSaved) {
        savedIds.push(id);
    }else{
        savedIds.splice(savedIds.indexOf(id), 1);
    }
    savedCount.textContent = savedIds.length;
});
}