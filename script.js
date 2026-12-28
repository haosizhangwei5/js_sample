const output_csv = document.getElementById('sales-data');
const totalSales = document.getElementById('act');

function csv_data(path) {
    const request = new XMLHttpRequest();
    request.addEventListener('load', (event) => {
        csv_array(event.target.responseText);
    });
    request.open('GET', path, true);
    request.send();
}

function csv_array(data) {
    const lines = data.trim().split(/\r?\n/);   // 末尾の空行・\r\n 対策
    let total = 0;
    let html = '';

    for (let i = 1; i < lines.length; i++) {    // 0行目はヘッダーなので飛ばす
        const cols = lines[i].split(',');
        const subtotal = Number(cols[2]) * Number(cols[3]);  // 単価 × 個数
        total += subtotal;

        html += '<tr>';
        cols.forEach((col) => {
            html += `<td>${col}</td>`;
        });
        html += '</tr>';
    }

    output_csv.innerHTML = html;
    totalSales.textContent = total.toLocaleString();         // 合計値表示
}

csv_data('売上管理.csv');   