const unfavoriteDrink = [
    {
        nama: "Kopi Hitam",
        harga: 15000,
        tersedia: true,
        topping: ["Asem"],
        lokasi: {
            kota: "Madiun"
        }
    },
    {
        nama: "Espresso",
        harga: 18000,
        tersedia: false,
        topping: ["Oreo"],
        lokasi: {
            kota: "Surabaya"
        }
    },
    {
        nama: "Jahe Hangat",
        harga: 12000,
        tersedia: true,
        topping: ["Daun Mint"],
        lokasi: {
            kota: "Malang"
        }
    },
    {
        nama: "Soda",
        harga: 10000,
        tersedia: true,
        topping: ["Susu Kental Manis", "Sirup"],
        lokasi: {
            kota: "Jakarta"
        }
    },
    {
        nama: "Jamu Pahit",
        harga: 8000,
        tersedia: false,
        topping: ["Kunyit"],
        lokasi: {
            kota: "Yogyakarta"
        }
    }
];

for (let i = 0; i < unfavoriteDrink.length; i++) {

    console.log(`\n=== Unfavorite Drink ${i + 1} ===`);

    for (let key in unfavoriteDrink[i]) {
        console.log(`${key}:`, unfavoriteDrink[i][key]);
    }

}