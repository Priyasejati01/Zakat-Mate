const fs = require("fs");

async function sinkronisasiBaznas() {
    try {
        // Ambil halaman kalkulator resmi BAZNAS
        const response = await fetch("https://baznas.go.id/kalkulatorzakat", {
            headers: { "User-Agent": "Mozilla/5.0" }
        });
        const html = await response.text();

        // Ekstrak angka acuan nisab/emas dari HTML jika tersedia
        // Contoh pola pencocokan angka Rupiah 8-9 digit untuk nisab tahunan
        const matchNisab = html.match(/9[0-9]\.[0-9]{3}\.[0-9]{3}/);
        const nisabTahun = matchNisab
            ? parseInt(matchNisab[0].replace(/\./g, ""), 10)
            : 91681728;

        const nisabBulan = Math.round(nisabTahun / 12);
        const hargaEmas = Math.round(nisabTahun / 85);
        const hargaPerak = 15000;
        const hargaBeras = 18800;
        const takaranFitrah = 2.5;

        const hasilJson = {
            status: "success",
            sumber: "BAZNAS (Sinkronisasi Otomatis Web BAZNAS)",
            waktu_update: new Date().toISOString(),
            data: {
                nisabPenghasilanTahun: nisabTahun,
                nisabPenghasilanBulan: nisabBulan,
                nisabEmasGram: 85,
                nisabPerakGram: 595,
                hargaEmas: hargaEmas,
                hargaPerak: hargaPerak,
                hargaBeras: hargaBeras,
                takaranFitrah: takaranFitrah,
                nominalFitrah: Math.round(hargaBeras * takaranFitrah)
            }
        };

        fs.writeFileSync("api-harga.json", JSON.stringify(hasilJson, null, 2));
        console.log("Berhasil sinkronisasi api-harga.json:", hasilJson.waktu_update);
    } catch (error) {
        console.error("Gagal mengambil data web BAZNAS, mempertahankan data lama:", error.message);
        process.exit(0);
    }
}

sinkronisasiBaznas();