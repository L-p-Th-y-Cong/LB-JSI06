const detail =
    document.getElementById("tankDetail");


const params =
    new URLSearchParams(
        window.location.search
    );


const tankId =
    params.get("id");


const index =
    tanks.findIndex(
        tank => tank.id === tankId
    );


if (index === -1) {

    detail.innerHTML = `

        <section class="not-found">

            <h1>Tank không tồn tại</h1>

            <p>
                Không tìm thấy dữ liệu cho tank này.
            </p>

            <a
                href="tanks.html"
                class="primary-btn"
            >
                ← Quay lại
            </a>

        </section>

    `;

} else {

    renderDetail(index);

}


// ==========================================
// RENDER DETAIL
// ==========================================

function renderDetail(index) {

    const tank =
        tanks[index];


    const previous =
        tanks[
            (index - 1 + tanks.length)
            % tanks.length
        ];


    const next =
        tanks[
            (index + 1)
            % tanks.length
        ];


    detail.innerHTML = `

        <section class="detail-header">

            <div class="detail-header-content">

                <a
                    href="tanks.html"
                    class="back-link"
                >
                    ← Quay lại danh sách
                </a>


                <div class="detail-label">
                    ${tank.countryName}
                    /
                    ${tank.typeName}
                </div>


                <h1>${tank.name}</h1>

                <p>
                    ${tank.description}
                </p>

            </div>

        </section>


        <section class="detail-container">


            <div class="detail-image">

                <img
                    src="${tank.image}"
                    alt="${tank.name}"
                    onerror="
                        this.style.display='none';
                        this.parentElement.classList.add('image-placeholder');
                    "
                >

            </div>


            <div class="detail-info">

                <div class="status-badge">
                    ${tank.status}
                </div>


                <h2>Thông số kỹ thuật</h2>


                <div class="spec-grid">

                    <div class="spec-item">
                        <span>Năm</span>
                        <strong>${tank.year}</strong>
                    </div>


                    <div class="spec-item">
                        <span>Quốc gia</span>
                        <strong>${tank.countryName}</strong>
                    </div>


                    <div class="spec-item">
                        <span>Phân loại</span>
                        <strong>${tank.typeName}</strong>
                    </div>


                    <div class="spec-item">
                        <span>Khối lượng</span>
                        <strong>${tank.weight}</strong>
                    </div>


                    <div class="spec-item">
                        <span>Kíp lái</span>
                        <strong>${tank.crew}</strong>
                    </div>


                    <div class="spec-item">
                        <span>Pháo chính</span>
                        <strong>${tank.gun}</strong>
                    </div>


                    <div class="spec-item">
                        <span>Tốc độ</span>
                        <strong>${tank.speed}</strong>
                    </div>


                    <div class="spec-item">
                        <span>Giáp</span>
                        <strong>${tank.armor}</strong>
                    </div>

                </div>

            </div>

        </section>


        <section class="detail-description">

            <div>

                <p class="eyebrow">
                    ABOUT THE TANK
                </p>

                <h2>
                    Về ${tank.name}
                </h2>

            </div>


            <p>
                ${tank.description}
            </p>

        </section>


        <section class="tank-navigation">

            <a
                href="detail.html?id=${previous.id}"
                class="tank-nav previous"
            >

                <span>← Tank trước</span>

                <strong>
                    ${previous.name}
                </strong>

            </a>


            <a
                href="detail.html?id=${next.id}"
                class="tank-nav next"
            >

                <span>Tank tiếp theo →</span>

                <strong>
                    ${next.name}
                </strong>

            </a>

        </section>

    `;

}
