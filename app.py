from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/', methods=['GET', 'POST'])
def home():

    result = None

    if request.method == 'POST':

        zakat_type = request.form['zakat_type']
        amount = float(request.form['amount'])

        if zakat_type == 'maal':

            nisab = 85000000

            if amount >= nisab:
                zakat = amount * 0.025
                result = f"Zakat Maal yang harus dibayar: Rp {zakat:,.0f}"
            else:
                result = "Harta belum mencapai nisab zakat maal"

        elif zakat_type == 'emas':

            nisab1 = 85

            if amount >= nisab1:
                zakat = amount * 0.025
                result = f"Zakat Emas yang harus dibayar: {zakat:.2f} gram"
            else:
                result = "Emas belum mencapai nisab (85 gram)"

        elif zakat_type == 'perak':

            nisab2 = 595
            
            if amount >= nisab2:
                zakat = amount * 0.025
                result = f"Zakat Perak yang harus dibayar: {zakat:.2f} gram"
            else:
                result = "Perak belum mencapai nisab (595 gram)"

        elif zakat_type == 'fitrah':
            zakat = amount * 2.5
            result = f"Zakat Fitrah yang harus dibayar: {zakat:.2f} kg beras"

    return render_template(
        'index.html',
        result=result
    )

if __name__ == '__main__':
    app.run(debug=True)