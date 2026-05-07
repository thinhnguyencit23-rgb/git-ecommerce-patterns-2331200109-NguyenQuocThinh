import { InventoryService } from '../../services/InventoryService.js';
import { PaymentService } from '../../services/PaymentService.js';
import { ShippingService } from '../../services/ShippingService.js';

class CheckoutFacade {
    constructor() {
        this.inventoryService = new InventoryService();
        this.paymentService = new PaymentService();
        this.shippingService = new ShippingService();
    }

    placeOrder(orderDetails) {
        if (!orderDetails || !orderDetails.productIds || !orderDetails.userId) {
            console.error('[Checkout] Invalid order details provided.');
            return { success: false, reason: 'Invalid order details' };
        }

        const { userId, productIds, shippingInfo, amount } = orderDetails;

        console.log('[Checkout] Starting checkout process...');

        // 1. Check stock
        const inStock = this.inventoryService.checkStock(productIds);
        if (!inStock) {
            console.error('[Checkout] One or more items are out of stock.');
            return { success: false, reason: 'Out of stock' };
        }
        console.log('[Checkout] Stock check passed.');

        // 2. Process payment
        const payAmount = typeof amount === 'number' ? amount : 0;
        const paymentSuccess = this.paymentService.processPayment(userId, payAmount);
        if (!paymentSuccess) {
            console.error('[Checkout] Payment failed.');
            return { success: false, reason: 'Payment failed' };
        }
        console.log('[Checkout] Payment processed successfully.');

        // 3. Arrange shipping
        const shipment = this.shippingService.arrangeShipping(userId, shippingInfo);
        console.log('[Checkout] Shipping arranged:', shipment);

        // 4. Finalize
        console.log('[Checkout] Order completed successfully.');
        return { success: true, shipment };
    }
}

export { CheckoutFacade };
