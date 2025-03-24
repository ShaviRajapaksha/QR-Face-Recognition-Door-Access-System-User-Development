import React from 'react';
import { useLocation } from 'react-router-dom';

const PaymentSucess = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const orderId = queryParams.get('order_id');

  return (
    <div>
      <h1>Payment Success</h1>
      {orderId && <p>Your order ID is: {orderId}</p>}
    </div>
  );
};

export default PaymentSucess;