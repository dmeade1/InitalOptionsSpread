class BlackScholes {
    static normalCDF(x) {
        const a1 = 0.31938153;
        const a2 = -0.356563782;
        const a3 = 1.781477937;
        const a4 = -1.821255978;
        const a5 = 1.330274429;
        const L = Math.abs(x);
        const K = 1.0 / (1.0 + 0.2316419 * L);
        const cdf = 1.0 - 1.0 / Math.sqrt(2 * Math.PI) * Math.exp(-L * L / 2.0) * 
                    (a1 * K + a2 * K * K + a3 * Math.pow(K, 3) + a4 * Math.pow(K, 4) + a5 * Math.pow(K, 5));
        return x < 0 ? 1.0 - cdf : cdf;
    }

    static normalPDF(x) {
        return Math.exp(-x * x / 2.0) / Math.sqrt(2 * Math.PI);
    }

    static calculateD1(S, K, T, r, sigma, q = 0) {
        return (Math.log(S / K) + (r - q + 0.5 * sigma * sigma) * T) / (sigma * Math.sqrt(T));
    }

    static calculateD2(d1, sigma, T) {
        return d1 - sigma * Math.sqrt(T);
    }

    static callPrice(S, K, T, r, sigma, q = 0) {
        if (T <= 0) return Math.max(S - K, 0);
        
        const d1 = this.calculateD1(S, K, T, r, sigma, q);
        const d2 = this.calculateD2(d1, sigma, T);
        
        return S * Math.exp(-q * T) * this.normalCDF(d1) - K * Math.exp(-r * T) * this.normalCDF(d2);
    }

    static putPrice(S, K, T, r, sigma, q = 0) {
        if (T <= 0) return Math.max(K - S, 0);
        
        const d1 = this.calculateD1(S, K, T, r, sigma, q);
        const d2 = this.calculateD2(d1, sigma, T);
        
        return K * Math.exp(-r * T) * this.normalCDF(-d2) - S * Math.exp(-q * T) * this.normalCDF(-d1);
    }

    static delta(S, K, T, r, sigma, q = 0, isCall = true) {
        if (T <= 0) return isCall ? (S >= K ? 1 : 0) : (S <= K ? -1 : 0);
        
        const d1 = this.calculateD1(S, K, T, r, sigma, q);
        
        if (isCall) {
            return Math.exp(-q * T) * this.normalCDF(d1);
        } else {
            return -Math.exp(-q * T) * this.normalCDF(-d1);
        }
    }

    static gamma(S, K, T, r, sigma, q = 0) {
        if (T <= 0) return 0;
        
        const d1 = this.calculateD1(S, K, T, r, sigma, q);
        return Math.exp(-q * T) * this.normalPDF(d1) / (S * sigma * Math.sqrt(T));
    }

    static theta(S, K, T, r, sigma, q = 0, isCall = true) {
        if (T <= 0) return 0;
        
        const d1 = this.calculateD1(S, K, T, r, sigma, q);
        const d2 = this.calculateD2(d1, sigma, T);
        
        const term1 = -S * this.normalPDF(d1) * sigma * Math.exp(-q * T) / (2 * Math.sqrt(T));
        
        if (isCall) {
            const term2 = q * S * this.normalCDF(d1) * Math.exp(-q * T);
            const term3 = -r * K * Math.exp(-r * T) * this.normalCDF(d2);
            return (term1 + term2 + term3) / 365;
        } else {
            const term2 = -q * S * this.normalCDF(-d1) * Math.exp(-q * T);
            const term3 = r * K * Math.exp(-r * T) * this.normalCDF(-d2);
            return (term1 + term2 + term3) / 365;
        }
    }

    static vega(S, K, T, r, sigma, q = 0) {
        if (T <= 0) return 0;
        
        const d1 = this.calculateD1(S, K, T, r, sigma, q);
        return S * Math.exp(-q * T) * this.normalPDF(d1) * Math.sqrt(T) / 100;
    }

    static rho(S, K, T, r, sigma, q = 0, isCall = true) {
        if (T <= 0) return 0;
        
        const d1 = this.calculateD1(S, K, T, r, sigma, q);
        const d2 = this.calculateD2(d1, sigma, T);
        
        if (isCall) {
            return K * T * Math.exp(-r * T) * this.normalCDF(d2) / 100;
        } else {
            return -K * T * Math.exp(-r * T) * this.normalCDF(-d2) / 100;
        }
    }

    static calculateGreeks(S, K, T, r, sigma, q = 0, isCall = true) {
        const price = isCall ? this.callPrice(S, K, T, r, sigma, q) : this.putPrice(S, K, T, r, sigma, q);
        const delta = this.delta(S, K, T, r, sigma, q, isCall);
        const gamma = this.gamma(S, K, T, r, sigma, q);
        const theta = this.theta(S, K, T, r, sigma, q, isCall);
        const vega = this.vega(S, K, T, r, sigma, q);
        const rho = this.rho(S, K, T, r, sigma, q, isCall);
        
        return { price, delta, gamma, theta, vega, rho };
    }
}