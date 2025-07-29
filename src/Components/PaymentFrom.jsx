import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import React from 'react';

const PaymentFrom = () => {
    const stripe = useStripe();
    const elements = useElements();


    const handlePay = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) {
            // Stripe.js has not loaded yet. Make sure to disable
            // form submission until Stripe.js has loaded.
            return;
        }
        const card = elements.getElement(CardElement);

        if (card == null) {
            return;
        }
        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: 'card',
            card,
        });

        if (error) {
            console.log('[error]', error);
        } else {
            console.log('[PaymentMethod]', paymentMethod);
        }


    }
    return (
        <div className='h-screen'>
            <form onSubmit={handlePay}  className="max-w-md mx-auto p-4 space-y-20 shadow rounded bg-white">
                <CardElement>
                    
                </CardElement>
                <button type="submit" className='btn btn-primary w-full' disabled={!stripe}>Pay</button>
            </form>
        </div>
    );
};

export default PaymentFrom;