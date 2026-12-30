const tanks = [

    // ==========================================
    // USA - LIGHT
    // ==========================================

    {
        id: "m3-stuart",
        name: "M3 Stuart",
        country: "USA",
        countryName: "United States",
        type: "light",
        typeName: "Light Tank",

        year: "1941",
        weight: "14.7 t",
        crew: "4",
        gun: "37 mm",
        speed: "58 km/h",
        armor: "13–51 mm",

        image: "assets/image/USA/USA_light_tank/m3stuart.jpg",

        status: "Production / Combat",
        
        description:
            "M3 Stuart là một light tank nổi tiếng của Mỹ trong giai đoạn đầu WWII. Xe tập trung vào khả năng cơ động và trinh sát."
    },


    {
        id: "m5-stuart",
        name: "M5 Stuart",
        country: "USA",
        countryName: "United States",
        type: "light",
        typeName: "Light Tank",

        year: "1942",
        weight: "15.2 t",
        crew: "4",
        gun: "37 mm",
        speed: "58 km/h",
        armor: "13–51 mm",

        image: "assets/image/USA/USA_light_tank/m5-stuart.jpg",

        status: "Production / Combat",

        description:
            "M5 Stuart là sự phát triển tiếp theo của dòng Stuart, sử dụng hai động cơ Cadillac V8 và có thiết kế thân được cải tiến."
    },


    {
        id: "m24-chaffee",
        name: "M24 Chaffee",
        country: "USA",
        countryName: "United States",
        type: "light",
        typeName: "Light Tank",

        year: "1944",
        weight: "17.6 t",
        crew: "4–5",
        gun: "75 mm M6",
        speed: "56 km/h",
        armor: "10–38 mm",

        image: "assets/image/USA/USA_light_tank/m24chaffee.jpg",

        status: "Late-war / Combat",

        description:
            "M24 Chaffee được phát triển để thay thế M3 và M5 Stuart. Nó có pháo 75 mm nhẹ hơn, hệ thống treo hiện đại hơn và khả năng cơ động tốt."
    },


    // ==========================================
    // USA - MEDIUM
    // ==========================================

    {
        id: "m3-lee",
        name: "M3 Lee",
        country: "USA",
        countryName: "United States",
        type: "medium",
        typeName: "Medium Tank",

        year: "1941",
        weight: "29 t",
        crew: "6",
        gun: "75 mm + 37 mm",
        speed: "42 km/h",
        armor: "16–51 mm",

        image: "assets/image/USA/USA_medium_tank/m3le.jpg",

        status: "Production / Combat",

        description:
            "M3 Lee là medium tank chuyển tiếp của Mỹ. Thiết kế có pháo 75 mm đặt trong thân và pháo 37 mm trên tháp pháo."
    },


    {
        id: "m4-sherman",
        name: "M4 Sherman",
        country: "USA",
        countryName: "United States",
        type: "medium",
        typeName: "Medium Tank",

        year: "1942",
        weight: "Khoảng 30 t",
        crew: "5",
        gun: "75 mm hoặc 76 mm",
        speed: "Khoảng 40 km/h",
        armor: "Tùy phiên bản",

        image: "assets/image/USA/USA_medium_tank/sherman.jpg",

        status: "Mass production / Combat",

        description:
            "M4 Sherman là medium tank nổi tiếng nhất của Mỹ trong WWII. Xe được sản xuất với nhiều biến thể và sử dụng rộng rãi ở nhiều chiến trường."
    },


    {
        id: "m26-pershing",
        name: "M26 Pershing",
        country: "USA",
        countryName: "United States",
        type: "medium",
        typeName: "Medium Tank",

        year: "1945",
        weight: "Khoảng 41.7 t",
        crew: "5",
        gun: "90 mm",
        speed: "Khoảng 40 km/h",
        armor: "Tối đa khoảng 102 mm",

        image: "assets/image/USA/USA_medium_tank/m26pershing.jpg",

        status: "Originally heavy; later reclassified medium",

        description:
            "M26 Pershing được phát triển với mục tiêu tăng hỏa lực và khả năng bảo vệ so với Sherman. Trong giai đoạn cuối WWII, một số xe đã được đưa tới châu Âu."
    },


    // ==========================================
    // USA - HEAVY
    // ==========================================

    {
        id: "m6-heavy",
        name: "M6 Heavy Tank",
        country: "USA",
        countryName: "United States",
        type: "heavy",
        typeName: "Heavy Tank",

        year: "1941",
        weight: "Khoảng 57 t",
        crew: "6",
        gun: "3-inch",
        speed: "Khoảng 35 km/h",
        armor: "Tối đa khoảng 83 mm",

        image: "assets/image/USA/USA_heavy_tank/m6heavy.jpg",

        status: "Heavy tank / Never deployed overseas",

        description:
            "M6 là nỗ lực đầu tiên của Mỹ nhằm phát triển heavy tank trong WWII. Chỉ có số lượng nhỏ được chế tạo và chúng không được triển khai chiến đấu ở nước ngoài."
    },


    {
        id: "m4a3e2-jumbo",
        name: "M4A3E2 Jumbo",
        country: "USA",
        countryName: "United States",
        type: "heavy",
        typeName: "Heavy / Assault Tank",

        year: "1944",
        weight: "Khoảng 37.5 t",
        crew: "5",
        gun: "75 mm",
        speed: "Khoảng 35 km/h",
        armor: "Tăng cường mạnh ở phía trước",

        image: "assets/image/USA/USA_heavy_tank/m4a3e2-jumbo.jpg",

        status: "Assault tank / Combat",

        description:
            "M4A3E2 là phiên bản Sherman được tăng cường giáp để đảm nhiệm vai trò assault tank. Khoảng 254 chiếc được chế tạo."
    },


    {
        id: "t26e5",
        name: "T26E5",
        country: "USA",
        countryName: "United States",
        type: "heavy",
        typeName: "Heavy / Assault Tank",

        year: "1945",
        weight: "Khoảng 46 t",
        crew: "5",
        gun: "90 mm M3",
        speed: "Khoảng 40 km/h",
        armor: "Giáp trước tăng cường",

        image: "assets/image/USA/USA_heavy_tank/t26e5.jpg",

        status: "Prototype / Late-war",

        description:
            "T26E5 là dự án assault tank dựa trên Pershing, tập trung vào việc tăng đáng kể giáp trước. Xe được phát triển vào năm 1945."
    },


    // ==========================================
    // SOVIET - LIGHT
    // ==========================================

    {
        id: "t60",
        name: "T-60",
        country: "Soviet",
        countryName: "Soviet Union",
        type: "light",
        typeName: "Light Tank",

        year: "1941",
        weight: "Khoảng 6 t",
        crew: "2",
        gun: "20 mm",
        speed: "Khoảng 44 km/h",
        armor: "7–35 mm",

        image: "assets/image/soviet/SOVIET_light_tank/t-60.jpg",

        status: "Production / Combat",

        description:
            "T-60 là light tank nhỏ gọn của Liên Xô, được phát triển nhanh chóng sau khi chiến tranh với Đức bắt đầu."
    },


    {
        id: "t70",
        name: "T-70",
        country: "Soviet",
        countryName: "Soviet Union",
        type: "light",
        typeName: "Light Tank",

        year: "1942",
        weight: "Khoảng 9.2 t",
        crew: "2",
        gun: "45 mm",
        speed: "Khoảng 45 km/h",
        armor: "10–60 mm",

        image: "assets/image/soviet/SOVIET_light_tank/t-70.jpg",

        status: "Production / Combat",

        description:
            "T-70 là sự phát triển tiếp theo của T-60 và trở thành một trong những light tank Liên Xô được sản xuất nhiều trong chiến tranh."
    },


    {
        id: "t80",
        name: "T-80",
        country: "Soviet",
        countryName: "Soviet Union",
        type: "light",
        typeName: "Light Tank",

        year: "1943",
        weight: "Khoảng 11.6 t",
        crew: "3",
        gun: "45 mm",
        speed: "Khoảng 45 km/h",
        armor: "10–35 mm",

        image: "assets/image/Soviet/SOVIET_light_tank/t-80.jpg",

        status: "Limited production",

        description:
            "T-80 là phiên bản phát triển từ T-70 với tháp pháo hai người. Việc sản xuất nhanh chóng bị chấm dứt do yêu cầu chiến trường thay đổi."
    },


    // ==========================================
    // SOVIET - MEDIUM
    // ==========================================

    {
        id: "t34",
        name: "T-34",
        country: "Soviet",
        countryName: "Soviet Union",
        type: "medium",
        typeName: "Medium Tank",

        year: "1940",
        weight: "Khoảng 26–30 t",
        crew: "4",
        gun: "76.2 mm",
        speed: "Khoảng 53 km/h",
        armor: "20–52 mm",

        image: "assets/image/soviet/SOVIET_medium_tank/t34-1942.jpg",

        status: "Mass production / Combat",

        description:
            "T-34 là một trong những medium tank quan trọng nhất của Liên Xô. Thiết kế nổi bật với giáp nghiêng, động cơ diesel và khả năng sản xuất hàng loạt."
    },


    {
        id: "t34-85",
        name: "T-34-85",
        country: "Soviet",
        countryName: "Soviet Union",
        type: "medium",
        typeName: "Medium Tank",

        year: "1943",
        weight: "Khoảng 32 t",
        crew: "5",
        gun: "85 mm",
        speed: "Khoảng 55 km/h",
        armor: "20–90 mm",

        image: "assets/image/soviet/SOVIET_medium_tank/t34-85.jpg",

        status: "Mass production / Combat",

        description:
            "T-34-85 nâng cấp T-34 bằng tháp pháo lớn hơn và pháo 85 mm, đồng thời cải thiện bố trí kíp lái."
    },


    {
        id: "t44",
        name: "T-44",
        country: "Soviet",
        countryName: "Soviet Union",
        type: "medium",
        typeName: "Medium Tank",

        year: "1944",
        weight: "Khoảng 31.8 t",
        crew: "4",
        gun: "85 mm",
        speed: "Khoảng 53 km/h",
        armor: "20–120 mm tùy vị trí",

        image: "assets/image/soviet/SOVIET_medium_tank/t44.jpg",

        status: "Late-war / Limited use",

        description:
            "T-44 được thiết kế như thế hệ kế nhiệm T-34. Nó xuất hiện cuối chiến tranh và có ảnh hưởng lớn tới các thiết kế tăng Liên Xô sau WWII."
    },


    // ==========================================
    // SOVIET - HEAVY
    // ==========================================

    {
        id: "kv1",
        name: "KV-1",
        country: "Soviet",
        countryName: "Soviet Union",
        type: "heavy",
        typeName: "Heavy Tank",

        year: "1939",
        weight: "Khoảng 45–47 t",
        crew: "5",
        gun: "76.2 mm",
        speed: "Khoảng 35 km/h",
        armor: "Tối đa khoảng 90 mm",

        image: "assets/image/soviet/SOVIET_heavy_tank/kv1.jpg",

        status: "Production / Combat",

        description:
            "KV-1 là heavy tank chủ lực của Liên Xô trong giai đoạn đầu WWII. Giáp dày giúp nó có khả năng chống lại nhiều loại pháo chống tăng thời kỳ đầu."
    },


    {
        id: "is1",
        name: "IS-1",
        country: "Soviet",
        countryName: "Soviet Union",
        type: "heavy",
        typeName: "Heavy Tank",

        year: "1943",
        weight: "Khoảng 44 t",
        crew: "4",
        gun: "85 mm",
        speed: "Khoảng 37 km/h",
        armor: "Tối đa khoảng 120 mm",

        image: "assets/image/soviet/SOVIET_heavy_tank/is-1.jpg",

        status: "Limited production / Combat",

        description:
            "IS-1 là bước phát triển tiếp theo của dòng KV. Xe có thiết kế mới và là tiền thân trực tiếp của IS-2."
    },


    {
        id: "is2",
        name: "IS-2",
        country: "Soviet",
        countryName: "Soviet Union",
        type: "heavy",
        typeName: "Heavy Tank",

        year: "1943",
        weight: "Khoảng 46 t",
        crew: "4",
        gun: "122 mm",
        speed: "Khoảng 37 km/h",
        armor: "Tối đa khoảng 120 mm",

        image: "assets/image/soviet/SOVIET_heavy_tank/is-2.jpg",

        status: "Production / Combat",

        description:
            "IS-2 là heavy tank nổi tiếng của Liên Xô, sử dụng pháo 122 mm và được dùng trong các hoạt động đột phá và chống lại các xe tăng Đức hạng nặng."
    },


    // ==========================================
    // GERMANY - LIGHT
    // ==========================================

    {
        id: "panzer-ii",
        name: "Panzer II",
        country: "Germany",
        countryName: "Germany",
        type: "light",
        typeName: "Light Tank",

        year: "1935",
        weight: "Khoảng 9 t",
        crew: "3",
        gun: "20 mm",
        speed: "Khoảng 40 km/h",
        armor: "5–35 mm",

        image: "assets/image/German/German_light_tank/panzer-ii.jpg",

        status: "Production / Early-war Combat",

        description:
            "Panzer II là light tank Đức được sử dụng rộng rãi trong giai đoạn đầu của WWII và đóng vai trò chuyển tiếp trước khi các dòng tank lớn hơn trở thành chủ lực."
    },


    {
        id: "panzer-35t",
        name: "Panzer 35(t)",
        country: "Germany",
        countryName: "Germany",
        type: "light",
        typeName: "Light Tank",

        year: "1935",
        weight: "Khoảng 10.5 t",
        crew: "4",
        gun: "37 mm",
        speed: "Khoảng 34 km/h",
        armor: "8–25 mm",

        image: "assets/image/German/German_light_tank/panzer-35(t).jpg",

        status: "Czech design / German service",

        description:
            "Panzer 35(t) là xe tăng thiết kế tại Tiệp Khắc và được Đức tiếp quản, đưa vào sử dụng sau khi Đức kiểm soát các cơ sở công nghiệp của Tiệp Khắc."
    },


    {
        id: "panzer-38t",
        name: "Panzer 38(t)",
        country: "Germany",
        countryName: "Germany",
        type: "light",
        typeName: "Light Tank",

        year: "1939",
        weight: "Khoảng 9.8 t",
        crew: "4",
        gun: "37 mm",
        speed: "Khoảng 42 km/h",
        armor: "8–50 mm tùy phiên bản",

        image: "assets/image/German/German_light_tank/panzer38(t).jpg",

        status: "Production / Combat",

        description:
            "Panzer 38(t) có nguồn gốc từ thiết kế LT vz. 38 của Tiệp Khắc và được Đức sử dụng rộng rãi trong giai đoạn đầu chiến tranh."
    },


    // ==========================================
    // GERMANY - MEDIUM
    // ==========================================

    {
        id: "panzer-iii",
        name: "Panzer III",
        country: "Germany",
        countryName: "Germany",
        type: "medium",
        typeName: "Medium Tank",

        year: "1939",
        weight: "Khoảng 23 t",
        crew: "5",
        gun: "37–75 mm tùy phiên bản",
        speed: "Khoảng 40 km/h",
        armor: "15–70 mm tùy phiên bản",

        image: "assets/image/German/German_medium_tank/panzer-iii.jpg",

        status: "Production / Combat",

        description:
            "Panzer III là một trong những medium tank quan trọng của Đức trong những năm đầu WWII. Xe được nâng cấp nhiều lần trong quá trình chiến tranh."
    },


    {
        id: "panzer-iv",
        name: "Panzer IV",
        country: "Germany",
        countryName: "Germany",
        type: "medium",
        typeName: "Medium Tank",

        year: "1939",
        weight: "Khoảng 25 t",
        crew: "5",
        gun: "75 mm",
        speed: "Khoảng 38–42 km/h",
        armor: "Tăng dần theo phiên bản",

        image: "assets/image/German/German_medium_tank/panzer-iv.jpg",

        status: "Mass production / Combat",

        description:
            "Panzer IV ban đầu được thiết kế để hỗ trợ bộ binh nhưng sau đó trở thành một trong những medium tank chủ lực của Đức."
    },


    {
        id: "panther",
        name: "Panther",
        country: "Germany",
        countryName: "Germany",
        type: "medium",
        typeName: "Medium Tank",

        year: "1943",
        weight: "Khoảng 44.8 t",
        crew: "5",
        gun: "75 mm KwK 42",
        speed: "Khoảng 46 km/h",
        armor: "Tối đa khoảng 100 mm",

        image: "assets/image/German/German_medium_tank/panther.jpg",

        status: "Production / Combat",

        description:
            "Panther là medium tank được phát triển trong bối cảnh Đức cần một thiết kế mới có hỏa lực và khả năng bảo vệ cao hơn."
    },


    // ==========================================
    // GERMANY - HEAVY
    // ==========================================

    {
        id: "tiger-i",
        name: "Tiger I",
        country: "Germany",
        countryName: "Germany",
        type: "heavy",
        typeName: "Heavy Tank",

        year: "1942",
        weight: "Khoảng 57 t",
        crew: "5",
        gun: "88 mm KwK 36",
        speed: "Khoảng 38 km/h",
        armor: "Tối đa khoảng 100 mm",

        image: "assets/image/German/German_heavy_tank/tiger-i.jpg",

        status: "Production / Combat",

        description:
            "Tiger I là heavy tank nổi tiếng của Đức, kết hợp giáp dày với pháo 88 mm. Trọng lượng lớn khiến nó có yêu cầu cao về hậu cần và bảo trì."
    },


    {
        id: "tiger-ii",
        name: "Tiger II",
        country: "Germany",
        countryName: "Germany",
        type: "heavy",
        typeName: "Heavy Tank",

        year: "1944",
        weight: "Khoảng 69.8 t",
        crew: "5",
        gun: "88 mm KwK 43",
        speed: "Khoảng 38 km/h",
        armor: "Tối đa khoảng 180 mm",

        image: "assets/image/German/German_heavy_tank/tiger-ii.jpg",

        status: "Production / Late-war Combat",

        description:
            "Tiger II là thế hệ tiếp theo của Tiger I, có giáp nghiêng dày hơn và pháo 88 mm KwK 43. Xe được sản xuất với số lượng hạn chế."
    },


    {
        id: "vk3601h",
        name: "VK 36.01 (H)",
        country: "Germany",
        countryName: "Germany",
        type: "heavy",
        typeName: "Heavy Tank Prototype",

        year: "1942",
        weight: "Khoảng 40 t",
        crew: "5",
        gun: "75 mm",
        speed: "Khoảng 40 km/h",
        armor: "Tối đa khoảng 100 mm",

        image: "assets/image/German/German_heavy_tank/vk3601h.jpg",

        status: "Prototype / Development",

        description:
            "VK 36.01 (H) là dự án phát triển heavy tank của Đức. Thiết kế này không trở thành tank sản xuất hàng loạt nhưng đóng vai trò trong quá trình phát triển các dòng tank hạng nặng sau đó."
    }

];
