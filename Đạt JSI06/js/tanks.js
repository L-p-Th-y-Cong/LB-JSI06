let selectedCountry = "all";
let selectedType = "all";
let searchText = "";


// ==========================================
// ELEMENTS
// ==========================================

const grid =
    document.getElementById("tankGrid");

const searchInput =
    document.getElementById("searchInput");

const resultCount =
    document.getElementById("resultCount");


// ==========================================
// GET URL PARAMETERS
// ==========================================

const params =
    new URLSearchParams(
        window.location.search
    );

const urlCountry =
    params.get("country");

const urlType =
    params.get("type");


if (urlCountry) {
    selectedCountry = urlCountry;
}


if (urlType) {
    selectedType = urlType;
}


// ==========================================
// RENDER
// ==========================================

function renderTanks() {

    const filtered =
        tanks.filter(tank => {

            const matchCountry =
                selectedCountry === "all"
                ||
                tank.country === selectedCountry;


            const matchType =
                selectedType === "all"
                ||
                tank.type === selectedType;


            const search =
                searchText.toLowerCase();


            const matchSearch =
                tank.name
                    .toLowerCase()
                    .includes(search)
                ||
                tank.countryName
                    .toLowerCase()
                    .includes(search)
                ||
                tank.typeName
                    .toLowerCase()
                    .includes(search);


            return (
                matchCountry
                &&
                matchType
                &&
                matchSearch
            );

        });


    resultCount.textContent =
        `${filtered.length} tanks`;


    grid.innerHTML = "";


    if (filtered.length === 0) {

        grid.innerHTML = `
            <div class="empty-state">
                <h2>Không tìm thấy tank</h2>
                <p>Thử tìm kiếm bằng tên khác.</p>
            </div>
        `;

        return;
    }


    filtered.forEach(tank => {

        const card =
            document.createElement("article");

        card.className =
            `tank-card ${tank.country}`;


        card.innerHTML = `

            <div class="tank-image">

                <img
                    src="${tank.image}"
                    alt="${tank.name}"
                    onerror="this.style.display='none'; this.parentElement.classList.add('image-placeholder');"
                >

                <span>
                    ${tank.typeName}
                </span>

            </div>


            <div class="tank-card-content">

                <div class="tank-country">
                    ${tank.countryName}
                </div>

                <h2>${tank.name}</h2>

                <p>
                    ${tank.description}
                </p>


                <div class="tank-mini-info">

                    <div>
                        <small>Năm</small>
                        <strong>${tank.year}</strong>
                    </div>

                    <div>
                        <small>Pháo</small>
                        <strong>${tank.gun}</strong>
                    </div>

                    <div>
                        <small>Kíp lái</small>
                        <strong>${tank.crew}</strong>
                    </div>

                </div>


                <a
                    href="detail.html?id=${tank.id}"
                    class="card-link"
                >
                    Xem chi tiết →
                </a>

            </div>

        `;


        grid.appendChild(card);

    });

}


// ==========================================
// SEARCH
// ==========================================

if (searchInput) {

    searchInput.addEventListener(
        "input",
        event => {

            searchText =
                event.target.value;

            renderTanks();

        }
    );

}


// ==========================================
// COUNTRY FILTER
// ==========================================

document
    .querySelectorAll(".filter-btn")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                document
                    .querySelectorAll(".filter-btn")
                    .forEach(btn =>
                        btn.classList.remove("active")
                    );


                button.classList.add("active");


                selectedCountry =
                    button.dataset.filter;


                renderTanks();

            }
        );

    });


// ==========================================
// TYPE FILTER
// ==========================================

document
    .querySelectorAll(".type-btn")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                document
                    .querySelectorAll(".type-btn")
                    .forEach(btn =>
                        btn.classList.remove("active")
                    );


                button.classList.add("active");


                selectedType =
                    button.dataset.type;


                renderTanks();

            }
        );

    });


// ==========================================
// SET ACTIVE BUTTON FROM URL
// ==========================================

if (urlCountry) {

    document
        .querySelectorAll(".filter-btn")
        .forEach(button => {

            button.classList.remove("active");


            if (
                button.dataset.filter
                === urlCountry
            ) {
                button.classList.add("active");
            }

        });

}


if (urlType) {

    document
        .querySelectorAll(".type-btn")
        .forEach(button => {

            button.classList.remove("active");


            if (
                button.dataset.type
                === urlType
            ) {
                button.classList.add("active");
            }

        });

}


// ==========================================
// INITIAL RENDER
// ==========================================

renderTanks();
