// reports.js - Handle administrative sales analytics reporting
const fetchSalesReport = async () => {
  const container = document.getElementById('sales-report-container');
  const itemsTable = document.getElementById('report-items-table-body');
  if (!container) return;

  try {
    const res = await fetch(`${API_URL}/admin/reports/sales`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      }
    });
    const data = await res.json();

    if (data.success) {
      const report = data.report;
      
      // Update basic details on report widgets
      document.getElementById('report-sales-revenue').innerText = `$${report.totalSales.toFixed(2)}`;
      document.getElementById('report-sales-orders').innerText = report.totalCompletedOrders;

      if (itemsTable) {
        if (report.itemPerformance.length === 0) {
          itemsTable.innerHTML = `<tr><td colspan="3" style="text-align:center;">No completed sales metrics logged.</td></tr>`;
          return;
        }

        itemsTable.innerHTML = report.itemPerformance.map(perf => `
          <tr>
            <td><strong>${perf.itemName}</strong></td>
            <td>${perf.quantitySold} units</td>
            <td><strong>$${perf.totalRevenue.toFixed(2)}</strong></td>
          </tr>
        `).join('');
      }
    }
  } catch (error) {
    console.error('Error loading sales performance report data:', error);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (getAuthToken() && isAdmin()) {
    fetchSalesReport();
  }
});
