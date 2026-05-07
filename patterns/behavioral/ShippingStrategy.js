// The Context class that uses a strategy
class ShippingCalculator {
    setStrategy(strategy) {
        this.strategy = strategy;
    }

    calculate(packageDetails) {
        if (!this.strategy || typeof this.strategy.calculate !== 'function') {
            throw new Error('No valid shipping strategy set.');
        }
        return this.strategy.calculate(packageDetails);
    }
}

// The Strategy interface (conceptual in JS)
class ShippingStrategy {
    calculate(packageDetails) {
        throw new Error("This method should be overridden!");
    }
}

// Concrete Strategy 1: Flat Rate
class FlatRateStrategy extends ShippingStrategy {
    calculate(packageDetails) {
        return 10;
    }
}

// Concrete Strategy 2: Weight-Based
class WeightBasedStrategy extends ShippingStrategy {
    calculate(packageDetails) {
        const weight = packageDetails && packageDetails.weight ? packageDetails.weight : 0;
        const ratePerKg = 3; // $3 per kg
        return Number((weight * ratePerKg).toFixed(2));
    }
}

export { ShippingCalculator, FlatRateStrategy, WeightBasedStrategy };
