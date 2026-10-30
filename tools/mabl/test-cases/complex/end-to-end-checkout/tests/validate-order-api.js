/**
 * mabl Custom JS Step: Validate Order Status via Backend API
 */
async function validateOrderAPI(mablInputs, callback) {
  try {
    const response = await fetch('http://localhost:3000/api/orders', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });

    if (!response.ok) {
      throw new Error(`API returned HTTP ${response.status}`);
    }

    const data = await response.json();
    const orders = data.orders || data;
    console.log(`[mabl API Validation] Tìm thấy ${orders.length} đơn hàng.`);

    const latestOrder = orders[0];
    if (latestOrder && latestOrder.status === 'pending') {
      console.log(`[mabl API Validation] Đơn hàng mới nhất hợp lệ: status=pending, total=${latestOrder.total_amount}`);
      callback(true);
    } else {
      callback(false);
    }
  } catch (err) {
    console.error(`[mabl API Error]: ${err.message}`);
    callback(false);
  }
}

