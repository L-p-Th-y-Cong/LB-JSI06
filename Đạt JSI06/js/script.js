// Dữ liệu danh sách xe tăng chuẩn đuôi .jpg cho cả 3 nước
const tankData = [
    {
        country: 'german',
        countryName: 'Đức (Germany)',
        categories: [
            {
                name: 'Xe Tăng Hạng Nhẹ',
                tanks: [
                    { name: 'Panzer 35(t)', img: 'image/German/German/German_light_tank/panzer35.jpg' },
                    { name: 'Panzer 38(t)', img: 'image/German/German/German_light_tank/panzer38.jpg' },
                    { name: 'Panzerjäger I', img: 'image/German/German/German_light_tank/panzer_jeager.jpg' },
                ]
            },
            {
                name: 'Xe Tăng Hạng Trung',
                tanks: [
                    { name: 'Panzer III', img: 'image/German/German/German_medium_tank/panzer3.jpg' },
                    { name: 'Panzer IV', img: 'image/German/German/German_medium_tank/panzer_IV.jpg' },
                    { name: 'E 50', img: 'image/German/German/German_medium_tank/e50.jpg' }
                ]
            },
            {
                name: 'Xe Tăng Hạng Nặng',
                tanks: [
                    { name: 'Tiger I', img: 'image/German/German/German_heavy_tank/tiger.jpg' },
                    { name: 'King Tiger (Tiger II)', img: 'image/German/German/German_heavy_tank/kingtiger.jpg' },
                    { name: 'Panzer V (Panther)', img: 'image/German/German/German_heavy_tank/panzerV.jpg' }
                ]
            }
        ]
    },
    {
        country: 'american',
        countryName: 'Mỹ (United States)',
        categories: [
            {
                name: 'Xe Tăng Hạng Nhẹ',
                tanks: [
                    { name: 'M22 Locust', img: 'image/American/American/American_light_tank/M22Locust.jpg' },
                    { name: 'M24 Chaffee', img: 'image/American/American/American_light_tank/M24_Chaffee.jpg' },
                    { name: 'M41 Walker Bulldog', img: 'image/American/American/American_light_tank/M41_Walker_Bulldog.jpg' }
                ]
            },
            {
                name: 'Xe Tăng Hạng Trung',
                tanks: [
                    { name: 'M4 Sherman', img: 'image/American/American/American_medium_tank/M4Sherman.jpg' },
                    { name: 'M48 Patton', img: 'image/American/American/American_medium_tank/M48_Patton.jpg' },
                    { name: 'M60', img: 'image/American/American/American_medium_tank/M60.jpg' }
                ]
            },
            {
                name: 'Xe Tăng Hạng Nặng',
                tanks: [
                    { name: 'T29', img: 'image/American/American/American_heavy_tank/T29.jpg' },
                    { name: 'T30', img: 'image/American/American/American_heavy_tank/T30.jpg' },
                    { name: 'M103', img: 'image/American/American/American_heavy_tank/M103.jpg' }
                ]
            }
        ]
    },
    {
        country: 'soviet',
        countryName: 'Liên Xô (Soviet Union)',
        categories: [
            {
                name: 'Xe Tăng Hạng Nhẹ',
                tanks: [
                    { name: 'BT-7', img: 'image/Soviet/Soviet/Soviet_light_tank/BT-7.jpg' },
                    { name: 'T-26', img: 'image/Soviet/Soviet/Soviet_light_tank/T-26.jpg' },
                    { name: 'T-80 (Hạng nhẹ)', img: 'image/Soviet/Soviet/Soviet_light_tank/T-80.jpg' }
                ]
            },
            {
                name: 'Xe Tăng Hạng Trung',
                tanks: [
                    { name: 'T-34', img: 'image/Soviet/Soviet/Soviet_medium_tank/T-34.jpg' },
                    { name: 'T-44', img: 'image/Soviet/Soviet/Soviet_medium_tank/T-44.jpg' },
                    { name: 'T-54', img: 'image/Soviet/Soviet/Soviet_medium_tank/T-54.jpg' }
                ]
            },
            {
                name: 'Xe Tăng Hạng Nặng',
                tanks: [
                    { name: 'KV-1', img: 'image/Soviet/Soviet/Soviet_heavy_tank/KV-1.jpg' },
                    { name: 'IS-2', img: 'image/Soviet/Soviet/Soviet_heavy_tank/IS-2.jpg' },
                    { name: 'IS-7', img: 'image/Soviet/Soviet/Soviet_heavy_tank/IS-7.jpg' }
                ]
            }
        ]
    }
];

// Hàm hiển thị danh sách xe tăng tối ưu
function renderGallery(filter = 'all') {
    const container = document.getElementById('gallery');
    let fullHtml = ''; 

    tankData.forEach(item => {
        if (filter === 'all' || item.country === filter) {
            fullHtml += `<div class="country-section">`;
            fullHtml += `<h2 class="country-title">${item.countryName}</h2>`;

            item.categories.forEach(cat => {
                fullHtml += `<h3 class="category-title">${cat.name}</h3>`;
                fullHtml += `<div class="tank-grid">`;
                
                cat.tanks.forEach(tank => {
                    fullHtml += `
                        <div class="tank-card">
                            <img src="${tank.img}" 
                                 loading="lazy" 
                                 decoding="async" 
                                 alt="${tank.name}" 
                                 onerror="this.src='https://via.placeholder.com/300x200?text=Kh%C3%B4ng+th%E1%BA%A5y+%E1%BA%A3nh'">
                            <div class="tank-info">
                                <div class="tank-name">${tank.name}</div>
                                <span class="tank-badge">${cat.name}</span>
                            </div>
                        </div>
                    `;
                });

                fullHtml += `</div>`;
            });

            fullHtml += `</div>`;
        }
    });

    container.innerHTML = fullHtml;
}

// Xử lý nút lọc theo quốc gia
function filterCountry(country, event) {
    document.querySelectorAll('.btn').forEach(btn => btn.classList.remove('active'));
    if (event) {
        event.target.classList.add('active');
    }
    renderGallery(country);
}

// Khởi chạy khi trang tải xong
document.addEventListener('DOMContentLoaded', () => {
    renderGallery();
});