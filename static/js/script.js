const zakatType = document.getElementById("zakatType");
const inputLabel = document.getElementById("inputLabel");
const amountInput = document.getElementById("amount");
const calculateBtn = document.getElementById("calculateBtn");
const resultArea = document.getElementById("resultArea");

zakatType.addEventListener("change", function () {

    switch (this.value) {

        case "maal":
            inputLabel.innerText = "Jumlah Harta (Rp)";
            break;

        case "emas":
            inputLabel.innerText = "Jumlah Emas (gram)";
            break;

        case "perak":
            inputLabel.innerText = "Jumlah Perak (gram)";
            break;

        case "fitrah":
            inputLabel.innerText = "Jumlah Jiwa";
            break;

        default:
            inputLabel.innerText = "Masukkan Nilai";
    }
});

calculateBtn.addEventListener("click", function () {

    const type = zakatType.value;
    const amount = parseFloat(amountInput.value);

    let result = "";

    if (!type || isNaN(amount)) {
        result = "Silakan lengkapi data terlebih dahulu.";
    }

    else if (type === "maal") {

        const nisab = 85000000;

        if (amount >= nisab) {

            const zakat = amount * 0.025;

            result =
                `Sudah mencapai nisab.<br>
                Zakat yang harus dibayar:
                Rp ${zakat.toLocaleString("id-ID")}`;

        } else {

            result =
                "Harta belum mencapai nisab zakat maal.";

        }
    }

    else if (type === "emas") {

        if (amount >= 85) {

            const zakat = amount * 0.025;

            result =
                `Sudah mencapai nisab.<br>
                Zakat yang harus dibayar:
                ${zakat.toFixed(2)} gram`;

        } else {

            result =
                "Emas belum mencapai nisab (85 gram).";

        }
    }

    else if (type === "perak") {

        if (amount >= 595) {

            const zakat = amount * 0.025;

            result =
                `Sudah mencapai nisab.<br>
                Zakat yang harus dibayar:
                ${zakat.toFixed(2)} gram`;

        } else {

            result =
                "Perak belum mencapai nisab (595 gram).";

        }
    }

    else if (type === "fitrah") {

        const zakat = amount * 2.5;

        result =
            `Zakat fitrah yang harus dibayar:
            ${zakat.toFixed(2)} kg beras`;

    }

    resultArea.innerHTML = result;
    resultArea.classList.remove("d-none");

});