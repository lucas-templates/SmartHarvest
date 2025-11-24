// Live Field Monitoring Demo
class SmartHarvestMonitor {
    constructor() {
        this.temperature = 22;
        this.humidity = 65;
        this.sunlight = 75;
        this.soilMoisture = 60;
        this.harvestReadiness = 0;
        this.daysUntilHarvest = 0;
        this.init();
    }

    init() {
        // Start monitoring simulation
        this.updateStats();
        this.updateHarvestPrediction();
        
        // Update every 2 seconds for live effect
        setInterval(() => {
            this.updateStats();
        }, 2000);

        // Update harvest prediction every 3 seconds
        setInterval(() => {
            this.updateHarvestPrediction();
        }, 3000);
    }

    updateStats() {
        // Simulate realistic variations in sensor data
        this.temperature = this.getRandomValue(18, 28, this.temperature, 1.5);
        this.humidity = this.getRandomValue(55, 75, this.humidity, 3);
        this.sunlight = this.getRandomValue(60, 90, this.sunlight, 5);
        this.soilMoisture = this.getRandomValue(50, 70, this.soilMoisture, 2);

        // Update DOM with animation
        this.animateValue('temperature', Math.round(this.temperature), '°C');
        this.animateValue('humidity', Math.round(this.humidity), '%');
        this.animateValue('sunlight', Math.round(this.sunlight), '%');
        this.animateValue('soilMoisture', Math.round(this.soilMoisture), '%');
    }

    updateHarvestPrediction() {
        // Calculate harvest readiness based on multiple factors
        const tempScore = this.normalize(this.temperature, 18, 28);
        const humidityScore = this.normalize(this.humidity, 60, 70);
        const sunlightScore = this.normalize(this.sunlight, 70, 90);
        const soilScore = this.normalize(this.soilMoisture, 55, 65);

        // Weighted average
        this.harvestReadiness = Math.round(
            (tempScore * 0.3 + humidityScore * 0.2 + sunlightScore * 0.3 + soilScore * 0.2) * 100
        );

        // Calculate days until optimal harvest (inverse of readiness)
        this.daysUntilHarvest = Math.max(0, Math.round((100 - this.harvestReadiness) / 10));

        // Update prediction bar
        const fillElement = document.getElementById('predictionFill');
        const textElement = document.getElementById('predictionText');
        const daysElement = document.getElementById('predictionDays');

        if (fillElement && textElement && daysElement) {
            fillElement.style.width = this.harvestReadiness + '%';

            if (this.harvestReadiness >= 90) {
                textElement.textContent = 'Optimal harvest window open!';
                daysElement.textContent = 'Harvest ready now';
            } else if (this.harvestReadiness >= 70) {
                textElement.textContent = 'Approaching optimal harvest time';
                daysElement.textContent = `${this.daysUntilHarvest} days until optimal harvest`;
            } else if (this.harvestReadiness >= 50) {
                textElement.textContent = 'Crops developing well';
                daysElement.textContent = `${this.daysUntilHarvest} days until optimal harvest`;
            } else {
                textElement.textContent = 'Early growth stage - monitoring progress';
                daysElement.textContent = `${this.daysUntilHarvest} days until optimal harvest`;
            }
        }
    }

    getRandomValue(min, max, current, maxChange) {
        // Generate a new value close to current with realistic variation
        const change = (Math.random() - 0.5) * 2 * maxChange;
        const newValue = current + change;
        return Math.max(min, Math.min(max, newValue));
    }

    normalize(value, min, optimal) {
        // Normalize value to 0-1 scale where optimal is 1.0
        if (value <= min) return 0;
        if (value >= optimal) return 1;
        return (value - min) / (optimal - min);
    }

    animateValue(elementId, value, unit) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const currentValue = parseInt(element.textContent) || 0;
        const increment = value > currentValue ? 1 : -1;
        const duration = 500; // ms
        const steps = Math.abs(value - currentValue);
        const stepDuration = duration / steps;

        let current = currentValue;
        const timer = setInterval(() => {
            current += increment;
            element.textContent = current + unit;
            
            if ((increment > 0 && current >= value) || (increment < 0 && current <= value)) {
                element.textContent = value + unit;
                clearInterval(timer);
            }
        }, stepDuration);
    }
}

// Smooth scroll for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Initialize monitoring
    new SmartHarvestMonitor();

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll animation to feature cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

