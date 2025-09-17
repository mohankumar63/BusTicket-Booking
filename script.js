// Application state
let currentPage = 'home';
let searchData = {};
let selectedBus = null;
let selectedSeats = [];
let seatPrice = 0;

// Bus data with more routes and options
const busData = {
    'mumbai-pune': [
        { 
            id: 'MJ001', 
            name: 'MJ Express', 
            type: 'AC Sleeper', 
            departure: '22:30', 
            arrival: '06:00+1', 
            duration: '7h 30m', 
            price: 850,
            amenities: ['WiFi', 'Charging Point', 'Blanket', 'Water Bottle']
        },
        { 
            id: 'MJ002', 
            name: 'MJ Deluxe', 
            type: 'AC Semi-Sleeper', 
            departure: '23:45', 
            arrival: '07:15+1', 
            duration: '7h 30m', 
            price: 650,
            amenities: ['WiFi', 'Charging Point', 'Water Bottle']
        },
        { 
            id: 'MJ003', 
            name: 'MJ Royal', 
            type: 'Volvo Multi-Axle', 
            departure: '21:00', 
            arrival: '05:00+1', 
            duration: '8h 00m', 
            price: 950,
            amenities: ['WiFi', 'Entertainment', 'Meals', 'Blanket', 'Pillow']
        }
    ],
     'mumbai-bangalore': [
        { 
            id: 'MJ001', 
            name: 'MJ Express', 
            type: 'AC Sleeper', 
            departure: '22:30', 
            arrival: '06:00+1', 
            duration: '7h 30m', 
            price: 850,
            amenities: ['WiFi', 'Charging Point', 'Blanket', 'Water Bottle']
        },
        { 
            id: 'MJ002', 
            name: 'MJ Deluxe', 
            type: 'AC Semi-Sleeper', 
            departure: '23:45', 
            arrival: '07:15+1', 
            duration: '7h 30m', 
            price: 650,
            amenities: ['WiFi', 'Charging Point', 'Water Bottle']
        },
        { 
            id: 'MJ003', 
            name: 'MJ Royal', 
            type: 'Volvo Multi-Axle', 
            departure: '21:00', 
            arrival: '05:00+1', 
            duration: '8h 00m', 
            price: 950,
            amenities: ['WiFi', 'Entertainment', 'Meals', 'Blanket', 'Pillow']
        }
    ],
     'mumbai-chennai': [
        { 
            id: 'MJ001', 
            name: 'MJ Express', 
            type: 'AC Sleeper', 
            departure: '22:30', 
            arrival: '06:00+1', 
            duration: '7h 30m', 
            price: 850,
            amenities: ['WiFi', 'Charging Point', 'Blanket', 'Water Bottle']
        },
        { 
            id: 'MJ002', 
            name: 'MJ Deluxe', 
            type: 'AC Semi-Sleeper', 
            departure: '23:45', 
            arrival: '07:15+1', 
            duration: '7h 30m', 
            price: 650,
            amenities: ['WiFi', 'Charging Point', 'Water Bottle']
        },
        { 
            id: 'MJ003', 
            name: 'MJ Royal', 
            type: 'Volvo Multi-Axle', 
            departure: '21:00', 
            arrival: '05:00+1', 
            duration: '8h 00m', 
            price: 950,
            amenities: ['WiFi', 'Entertainment', 'Meals', 'Blanket', 'Pillow']
        }
    ],
     'mumbai-hyderabad': [
        { 
            id: 'MJ001', 
            name: 'MJ Express', 
            type: 'AC Sleeper', 
            departure: '22:30', 
            arrival: '06:00+1', 
            duration: '7h 30m', 
            price: 850,
            amenities: ['WiFi', 'Charging Point', 'Blanket', 'Water Bottle']
        },
        { 
            id: 'MJ002', 
            name: 'MJ Deluxe', 
            type: 'AC Semi-Sleeper', 
            departure: '23:45', 
            arrival: '07:15+1', 
            duration: '7h 30m', 
            price: 650,
            amenities: ['WiFi', 'Charging Point', 'Water Bottle']
        },
        { 
            id: 'MJ003', 
            name: 'MJ Royal', 
            type: 'Volvo Multi-Axle', 
            departure: '21:00', 
            arrival: '05:00+1', 
            duration: '8h 00m', 
            price: 950,
            amenities: ['WiFi', 'Entertainment', 'Meals', 'Blanket', 'Pillow']
        }
    ],
     'mumbai-kurnool': [
        { 
            id: 'MJ001', 
            name: 'MJ Express', 
            type: 'AC Sleeper', 
            departure: '22:30', 
            arrival: '06:00+1', 
            duration: '7h 30m', 
            price: 850,
            amenities: ['WiFi', 'Charging Point', 'Blanket', 'Water Bottle']
        },
        { 
            id: 'MJ002', 
            name: 'MJ Deluxe', 
            type: 'AC Semi-Sleeper', 
            departure: '23:45', 
            arrival: '07:15+1', 
            duration: '7h 30m', 
            price: 650,
            amenities: ['WiFi', 'Charging Point', 'Water Bottle']
        },
        { 
            id: 'MJ003', 
            name: 'MJ Royal', 
            type: 'Volvo Multi-Axle', 
            departure: '21:00', 
            arrival: '05:00+1', 
            duration: '8h 00m', 
            price: 950,
            amenities: ['WiFi', 'Entertainment', 'Meals', 'Blanket', 'Pillow']
        }
    ],
    'pune-mumbai': [
        { 
            id: 'MJ004', 
            name: 'MJ Travels', 
            type: 'AC Sleeper', 
            departure: '21:00', 
            arrival: '05:30+1', 
            duration: '8h 30m', 
            price: 800,
            amenities: ['WiFi', 'Charging Point', 'Blanket']
        },
        { 
            id: 'MJ005', 
            name: 'MJ Speed', 
            type: 'AC Seater', 
            departure: '06:00', 
            arrival: '10:30', 
            duration: '4h 30m', 
            price: 400,
            amenities: ['WiFi', 'Charging Point']
        }
    ],
    'pune-bangalore': [
        { 
            id: 'MJ004', 
            name: 'MJ Travels', 
            type: 'AC Sleeper', 
            departure: '21:00', 
            arrival: '05:30+1', 
            duration: '8h 30m', 
            price: 800,
            amenities: ['WiFi', 'Charging Point', 'Blanket']
        },
        { 
            id: 'MJ005', 
            name: 'MJ Speed', 
            type: 'AC Seater', 
            departure: '06:00', 
            arrival: '10:30', 
            duration: '4h 30m', 
            price: 400,
            amenities: ['WiFi', 'Charging Point']
        }
    ],
    'pune-chennai': [
        { 
            id: 'MJ004', 
            name: 'MJ Travels', 
            type: 'AC Sleeper', 
            departure: '21:00', 
            arrival: '05:30+1', 
            duration: '8h 30m', 
            price: 800,
            amenities: ['WiFi', 'Charging Point', 'Blanket']
        },
        { 
            id: 'MJ005', 
            name: 'MJ Speed', 
            type: 'AC Seater', 
            departure: '06:00', 
            arrival: '10:30', 
            duration: '4h 30m', 
            price: 400,
            amenities: ['WiFi', 'Charging Point']
        }
    ],
    'pune-hyderabad': [
        { 
            id: 'MJ004', 
            name: 'MJ Travels', 
            type: 'AC Sleeper', 
            departure: '21:00', 
            arrival: '05:30+1', 
            duration: '8h 30m', 
            price: 800,
            amenities: ['WiFi', 'Charging Point', 'Blanket']
        },
        { 
            id: 'MJ005', 
            name: 'MJ Speed', 
            type: 'AC Seater', 
            departure: '06:00', 
            arrival: '10:30', 
            duration: '4h 30m', 
            price: 400,
            amenities: ['WiFi', 'Charging Point']
        }
    ],
    'pune-kurnool': [
        { 
            id: 'MJ004', 
            name: 'MJ Travels', 
            type: 'AC Sleeper', 
            departure: '21:00', 
            arrival: '05:30+1', 
            duration: '8h 30m', 
            price: 1800,
            amenities: ['WiFi', 'Charging Point', 'Blanket']
        },
        { 
            id: 'MJ005', 
            name: 'MJ Speed', 
            type: 'AC Seater', 
            departure: '06:00', 
            arrival: '10:30', 
            duration: '4h 30m', 
            price: 400,
            amenities: ['WiFi', 'Charging Point']
        }
    ],
    'kurnool-hyderabad': [
        { 
            id: 'MJ006', 
            name: 'MJ City', 
            type: 'AC Seater', 
            departure: '06:00', 
            arrival: '10:30', 
            duration: '4h 30m', 
            price: 450,
            amenities: ['WiFi', 'Charging Point', 'Water Bottle']
        },
        { 
            id: 'MJ007', 
            name: 'MJ Comfort', 
            type: 'AC Semi-Sleeper', 
            departure: '14:00', 
            arrival: '18:45', 
            duration: '4h 45m', 
            price: 550,
            amenities: ['WiFi', 'Entertainment', 'Snacks', 'Charging Point']
        }
    ],
    'kurnool-mumbai': [
        { 
            id: 'MJ006', 
            name: 'MJ City', 
            type: 'AC Seater', 
            departure: '06:00', 
            arrival: '10:30', 
            duration: '4h 30m', 
            price: 450,
            amenities: ['WiFi', 'Charging Point', 'Water Bottle']
        },
        { 
            id: 'MJ007', 
            name: 'MJ Comfort', 
            type: 'AC Semi-Sleeper', 
            departure: '14:00', 
            arrival: '18:45', 
            duration: '4h 45m', 
            price: 550,
            amenities: ['WiFi', 'Entertainment', 'Snacks', 'Charging Point']
        }
    ],
    'kurnool-pune': [
        { 
            id: 'MJ006', 
            name: 'MJ City', 
            type: 'AC Seater', 
            departure: '06:00', 
            arrival: '10:30', 
            duration: '4h 30m', 
            price: 450,
            amenities: ['WiFi', 'Charging Point', 'Water Bottle']
        },
        { 
            id: 'MJ007', 
            name: 'MJ Comfort', 
            type: 'AC Semi-Sleeper', 
            departure: '14:00', 
            arrival: '18:45', 
            duration: '4h 45m', 
            price: 550,
            amenities: ['WiFi', 'Entertainment', 'Snacks', 'Charging Point']
        }
    ],
    'kurnool-bangalore': [
        { 
            id: 'MJ006', 
            name: 'MJ City', 
            type: 'AC Seater', 
            departure: '06:00', 
            arrival: '10:30', 
            duration: '4h 30m', 
            price: 450,
            amenities: ['WiFi', 'Charging Point', 'Water Bottle']
        },
        { 
            id: 'MJ007', 
            name: 'MJ Comfort', 
            type: 'AC Semi-Sleeper', 
            departure: '14:00', 
            arrival: '18:45', 
            duration: '4h 45m', 
            price: 1550,
            amenities: ['WiFi', 'Entertainment', 'Snacks', 'Charging Point']
        }
    ],
    'kurnool-chennai': [
        { 
            id: 'MJ006', 
            name: 'MJ City', 
            type: 'AC Seater', 
            departure: '06:00', 
            arrival: '10:30', 
            duration: '4h 30m', 
            price: 450,
            amenities: ['WiFi', 'Charging Point', 'Water Bottle']
        },
        { 
            id: 'MJ007', 
            name: 'MJ Comfort', 
            type: 'AC Semi-Sleeper', 
            departure: '14:00', 
            arrival: '18:45', 
            duration: '4h 45m', 
            price: 550,
            amenities: ['WiFi', 'Entertainment', 'Snacks', 'Charging Point']
        }
    ],
    'hyderabad-kurnool': [
        { 
            id: 'MJ008', 
            name: 'MJ Eagle', 
            type: 'AC Seater', 
            departure: '07:00', 
            arrival: '11:30', 
            duration: '4h 30m', 
            price: 450,
            amenities: ['WiFi', 'Charging Point', 'Water Bottle']
        },
         { 
            id: 'MJ007', 
            name: 'MJ Comfort', 
            type: 'AC Semi-Sleeper', 
            departure: '14:00', 
            arrival: '18:45', 
            duration: '4h 45m', 
            price: 550,
            amenities: ['WiFi', 'Entertainment', 'Snacks', 'Charging Point']
        }
    ],
     'hyderabad-mumbai': [
        { 
            id: 'MJ008', 
            name: 'MJ Eagle', 
            type: 'AC Seater', 
            departure: '07:00', 
            arrival: '11:30', 
            duration: '4h 30m', 
            price: 450,
            amenities: ['WiFi', 'Charging Point', 'Water Bottle']
        },
         { 
            id: 'MJ007', 
            name: 'MJ Comfort', 
            type: 'AC Semi-Sleeper', 
            departure: '14:00', 
            arrival: '18:45', 
            duration: '4h 45m', 
            price: 550,
            amenities: ['WiFi', 'Entertainment', 'Snacks', 'Charging Point']
        }
    ],
     'hyderabad-pune': [
        { 
            id: 'MJ008', 
            name: 'MJ Eagle', 
            type: 'AC Seater', 
            departure: '07:00', 
            arrival: '11:30', 
            duration: '4h 30m', 
            price: 450,
            amenities: ['WiFi', 'Charging Point', 'Water Bottle']
        },
         { 
            id: 'MJ007', 
            name: 'MJ Comfort', 
            type: 'AC Semi-Sleeper', 
            departure: '14:00', 
            arrival: '18:45', 
            duration: '4h 45m', 
            price: 550,
            amenities: ['WiFi', 'Entertainment', 'Snacks', 'Charging Point']
        }
    ],
     'hyderabad-chennai': [
        { 
            id: 'MJ008', 
            name: 'MJ Eagle', 
            type: 'AC Seater', 
            departure: '07:00', 
            arrival: '11:30', 
            duration: '4h 30m', 
            price: 450,
            amenities: ['WiFi', 'Charging Point', 'Water Bottle']
        },
         { 
            id: 'MJ007', 
            name: 'MJ Comfort', 
            type: 'AC Semi-Sleeper', 
            departure: '14:00', 
            arrival: '18:45', 
            duration: '4h 45m', 
            price: 550,
            amenities: ['WiFi', 'Entertainment', 'Snacks', 'Charging Point']
        }
    ],
     'hyderabad-bangalore': [
        { 
            id: 'MJ008', 
            name: 'MJ Eagle', 
            type: 'AC Seater', 
            departure: '07:00', 
            arrival: '11:30', 
            duration: '4h 30m', 
            price: 450,
            amenities: ['WiFi', 'Charging Point', 'Water Bottle']
        },
         { 
            id: 'MJ007', 
            name: 'MJ Comfort', 
            type: 'AC Semi-Sleeper', 
            departure: '14:00', 
            arrival: '18:45', 
            duration: '4h 45m', 
            price: 550,
            amenities: ['WiFi', 'Entertainment', 'Snacks', 'Charging Point']
        }
    ],
    'bangalore-chennai': [
        { 
            id: 'MJ009', 
            name: 'MJ Southern', 
            type: 'Volvo AC', 
            departure: '23:00', 
            arrival: '06:30+1', 
            duration: '7h 30m', 
            price: 750,
            amenities: ['WiFi', 'Entertainment', 'Charging Point', 'Blanket']
        },
         { 
            id: 'MJ007', 
            name: 'MJ Comfort', 
            type: 'AC Semi-Sleeper', 
            departure: '14:00', 
            arrival: '18:45', 
            duration: '4h 45m', 
            price: 1550,
            amenities: ['WiFi', 'Entertainment', 'Snacks', 'Charging Point']
        }
    ],
     'bangalore-mumbai': [
        { 
            id: 'MJ009', 
            name: 'MJ Southern', 
            type: 'Volvo AC', 
            departure: '23:00', 
            arrival: '06:30+1', 
            duration: '7h 30m', 
            price: 750,
            amenities: ['WiFi', 'Entertainment', 'Charging Point', 'Blanket']
        },
         { 
            id: 'MJ007', 
            name: 'MJ Comfort', 
            type: 'AC Semi-Sleeper', 
            departure: '14:00', 
            arrival: '18:45', 
            duration: '4h 45m', 
            price: 1550,
            amenities: ['WiFi', 'Entertainment', 'Snacks', 'Charging Point']
        }
    ],
     'bangalore-pune': [
        { 
            id: 'MJ009', 
            name: 'MJ Southern', 
            type: 'Volvo AC', 
            departure: '23:00', 
            arrival: '06:30+1', 
            duration: '7h 30m', 
            price: 750,
            amenities: ['WiFi', 'Entertainment', 'Charging Point', 'Blanket']
        },
         { 
            id: 'MJ007', 
            name: 'MJ Comfort', 
            type: 'AC Semi-Sleeper', 
            departure: '14:00', 
            arrival: '18:45', 
            duration: '4h 45m', 
            price: 1550,
            amenities: ['WiFi', 'Entertainment', 'Snacks', 'Charging Point']
        }
    ],
     'bangalore-hyderabad': [
        { 
            id: 'MJ009', 
            name: 'MJ Southern', 
            type: 'Volvo AC', 
            departure: '23:00', 
            arrival: '06:30+1', 
            duration: '7h 30m', 
            price: 750,
            amenities: ['WiFi', 'Entertainment', 'Charging Point', 'Blanket']
        },
         { 
            id: 'MJ007', 
            name: 'MJ Comfort', 
            type: 'AC Semi-Sleeper', 
            departure: '14:00', 
            arrival: '18:45', 
            duration: '4h 45m', 
            price: 1550,
            amenities: ['WiFi', 'Entertainment', 'Snacks', 'Charging Point']
        }
    ],
     'bangalore-kurnool': [
        { 
            id: 'MJ009', 
            name: 'MJ Southern', 
            type: 'Volvo AC', 
            departure: '23:00', 
            arrival: '06:30+1', 
            duration: '7h 30m', 
            price: 750,
            amenities: ['WiFi', 'Entertainment', 'Charging Point', 'Blanket']
        },
         { 
            id: 'MJ007', 
            name: 'MJ Comfort', 
            type: 'AC Semi-Sleeper', 
            departure: '14:00', 
            arrival: '18:45', 
            duration: '4h 45m', 
            price: 1550,
            amenities: ['WiFi', 'Entertainment', 'Snacks', 'Charging Point']
        }
    ],
    'chennai-mumbai': [
        { 
            id: 'MJ004', 
            name: 'MJ Travels', 
            type: 'AC Sleeper', 
            departure: '21:00', 
            arrival: '05:30+1', 
            duration: '8h 30m', 
            price: 1800,
            amenities: ['WiFi', 'Charging Point', 'Blanket']
        },
        { 
            id: 'MJ010', 
            name: 'MJ Tech City', 
            type: 'Volvo AC', 
            departure: '22:30', 
            arrival: '06:00+1', 
            duration: '7h 30m', 
            price: 750,
            amenities: ['WiFi', 'Entertainment', 'Charging Point', 'Blanket']
        }
    ],
    'chennai-pune': [
        { 
            id: 'MJ004', 
            name: 'MJ Travels', 
            type: 'AC Sleeper', 
            departure: '21:00', 
            arrival: '05:30+1', 
            duration: '8h 30m', 
            price: 1800,
            amenities: ['WiFi', 'Charging Point', 'Blanket']
        },
        { 
            id: 'MJ010', 
            name: 'MJ Tech City', 
            type: 'Volvo AC', 
            departure: '22:30', 
            arrival: '06:00+1', 
            duration: '7h 30m', 
            price: 750,
            amenities: ['WiFi', 'Entertainment', 'Charging Point', 'Blanket']
        }
    ],
    'chennai-hyderabad': [
        { 
            id: 'MJ004', 
            name: 'MJ Travels', 
            type: 'AC Sleeper', 
            departure: '21:00', 
            arrival: '05:30+1', 
            duration: '8h 30m', 
            price: 1800,
            amenities: ['WiFi', 'Charging Point', 'Blanket']
        },
        { 
            id: 'MJ010', 
            name: 'MJ Tech City', 
            type: 'Volvo AC', 
            departure: '22:30', 
            arrival: '06:00+1', 
            duration: '7h 30m', 
            price: 750,
            amenities: ['WiFi', 'Entertainment', 'Charging Point', 'Blanket']
        }
    ],
    'chennai-kurnool': [
        { 
            id: 'MJ004', 
            name: 'MJ Travels', 
            type: 'AC Sleeper', 
            departure: '21:00', 
            arrival: '05:30+1', 
            duration: '8h 30m', 
            price: 1800,
            amenities: ['WiFi', 'Charging Point', 'Blanket']
        },
        { 
            id: 'MJ010', 
            name: 'MJ Tech City', 
            type: 'Volvo AC', 
            departure: '22:30', 
            arrival: '06:00+1', 
            duration: '7h 30m', 
            price: 750,
            amenities: ['WiFi', 'Entertainment', 'Charging Point', 'Blanket']
        }
    ],
    'chennai-bangalore': [
        { 
            id: 'MJ004', 
            name: 'MJ Travels', 
            type: 'AC Sleeper', 
            departure: '21:00', 
            arrival: '05:30+1', 
            duration: '8h 30m', 
            price: 1800,
            amenities: ['WiFi', 'Charging Point', 'Blanket']
        },
        { 
            id: 'MJ010', 
            name: 'MJ Tech City', 
            type: 'Volvo AC', 
            departure: '22:30', 
            arrival: '06:00+1', 
            duration: '7h 30m', 
            price: 750,
            amenities: ['WiFi', 'Entertainment', 'Charging Point', 'Blanket']
        }
    ]
};

// Animation utilities
const AnimationUtils = {
    // Stagger animation for multiple elements
    staggerAnimation: (elements, className, delay = 100) => {
        elements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add(className);
            }, index * delay);
        });
    },

    // Create ripple effect for buttons
    createRipple: (event, element) => {
        const ripple = element.querySelector('.btn-ripple');
        if (ripple) {
            const rect = element.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';
            ripple.classList.add('active');
            setTimeout(() => ripple.classList.remove('active'), 600);
        }
    },

    // Smooth scroll with custom easing
    smoothScroll: (target, duration = 1000) => {
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        const easeInOutCubic = (t) => {
            return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
        };

        const animation = (currentTime) => {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);
            const ease = easeInOutCubic(progress);
            
            window.scrollTo(0, startPosition + distance * ease);
            
            if (progress < 1) {
                requestAnimationFrame(animation);
            }
        };
        
        requestAnimationFrame(animation);
    },

    // Particle effect for success actions
    createParticles: (x, y, color = '#ff6b6b') => {
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 6px;
                height: 6px;
                background: ${color};
                border-radius: 50%;
                pointer-events: none;
                z-index: 10000;
                left: ${x}px;
                top: ${y}px;
            `;
            document.body.appendChild(particle);

            const angle = (Math.PI * 2 * i) / 15;
            const velocity = 2 + Math.random() * 4;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;

            let opacity = 1;
            let size = 6;
            let posX = x;
            let posY = y;

            const animate = () => {
                posX += vx;
                posY += vy + 0.5; // gravity
                opacity -= 0.02;
                size *= 0.98;

                particle.style.left = posX + 'px';
                particle.style.top = posY + 'px';
                particle.style.opacity = opacity;
                particle.style.width = particle.style.height = size + 'px';

                if (opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    document.body.removeChild(particle);
                }
            };

            requestAnimationFrame(animate);
        }
    },

    // Show loading overlay
    showLoading: () => {
        document.getElementById('loadingOverlay').classList.add('show');
    },

    // Hide loading overlay
    hideLoading: () => {
        document.getElementById('loadingOverlay').classList.remove('show');
    }
};

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Set default date
    const today = new Date().toISOString().split('T')[0];
    const travelDateInput = document.getElementById('travelDate');
    if (travelDateInput) {
        travelDateInput.value = today;
        travelDateInput.min = today;
    }

    // Initialize event listeners
    setupEventListeners();
    
    // Initialize page
    showPage('home');
}

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const page = item.getAttribute('data-page');
            if (page) {
                navigateToPage(page);
                AnimationUtils.createRipple(e, item);
            }
        });
    });

    // Feature cards navigation
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const page = card.getAttribute('data-page');
            if (page) {
                navigateToPage(page);
                AnimationUtils.createRipple(e, card);
            }
        });
    });

    // Button event listeners
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            AnimationUtils.createRipple(e, btn);
            const page = btn.getAttribute('data-page');
            if (page) {
                navigateToPage(page);
            }
        });
    });

    // Search functionality
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', searchBuses);
    }

    // Track functionality
    const trackBtn = document.getElementById('trackBtn');
    if (trackBtn) {
        trackBtn.addEventListener('click', trackBus);
    }

    // Navigation buttons
    const backToSearchBtn = document.getElementById('backToSearchBtn');
    if (backToSearchBtn) {
        backToSearchBtn.addEventListener('click', () => showSection('searchSection'));
    }

    const selectSeatsBtn = document.getElementById('selectSeatsBtn');
    if (selectSeatsBtn) {
        selectSeatsBtn.addEventListener('click', () => {
            if (selectedBus) {
                showSection('seatSelectionSection');
                generateSeatMap();
            }
        });
    }

    const backToBusesBtn = document.getElementById('backToBusesBtn');
    if (backToBusesBtn) {
        backToBusesBtn.addEventListener('click', () => showSection('busListSection'));
    }

    const proceedToBookBtn = document.getElementById('proceedToBookBtn');
    if (proceedToBookBtn) {
        proceedToBookBtn.addEventListener('click', confirmBooking);
    }

    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', downloadTicket);
    }

    const newBookingBtn = document.getElementById('newBookingBtn');
    if (newBookingBtn) {
        newBookingBtn.addEventListener('click', () => {
            resetBooking();
            navigateToPage('booking');
        });
    }

    // Form focus effects
    document.querySelectorAll('.input-group input, .input-group select').forEach(input => {
        input.addEventListener('focus', () => {
            input.closest('.input-group').classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            input.closest('.input-group').classList.remove('focused');
        });
    });
}

function navigateToPage(page) {
    // Update navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    document.querySelector(`[data-page="${page}"]`).classList.add('active');
    
    // Show page
    showPage(page);
    currentPage = page;
}

function showPage(page) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(page).classList.add('active');
    
    // Reset booking sections when switching pages
    if (page === 'booking') {
        showSection('searchSection');
        resetBooking();
    }
}

function showSection(sectionId) {
    const sections = ['searchSection', 'busListSection', 'seatSelectionSection', 'confirmationSection'];
    sections.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.style.display = id === sectionId ? 'block' : 'none';
        }
    });
}

function searchBuses() {
    const fromCity = document.getElementById('fromCity').value;
    const toCity = document.getElementById('toCity').value;
    const travelDate = document.getElementById('travelDate').value;
    const passengerCount = document.getElementById('passengerCount').value;

    // Validation
    if (!fromCity || !toCity || !travelDate) {
        showMessage('searchMessage', 'Please fill in all required fields', 'error');
        return;
    }

    if (fromCity === toCity) {
        showMessage('searchMessage', 'Source and destination cannot be the same', 'error');
        return;
    }

    // Store search data
    searchData = { fromCity, toCity, travelDate, passengerCount };

    // Show loading
    AnimationUtils.showLoading();

    // Simulate API call delay
    setTimeout(() => {
        const routeKey = `${fromCity}-${toCity}`;
        const availableBuses = busData[routeKey] || [];

        if (availableBuses.length === 0) {
            AnimationUtils.hideLoading();
            showMessage('searchMessage', 'No buses available for this route', 'error');
            return;
        }

        displayBuses(availableBuses);
        AnimationUtils.hideLoading();
        showSection('busListSection');
    }, 1500);
}

function displayBuses(buses) {
    const busList = document.getElementById('busList');
    busList.innerHTML = '';

    buses.forEach((bus, index) => {
        const busCard = document.createElement('div');
        busCard.className = 'bus-card';
        busCard.innerHTML = `
            <div class="bus-info">
                <div class="bus-details">
                    <h3>${bus.name}</h3>
                    <p><strong>Type:</strong> ${bus.type}</p>
                    <p><strong>Departure:</strong> ${bus.departure} | <strong>Arrival:</strong> ${bus.arrival}</p>
                    <p><strong>Duration:</strong> ${bus.duration}</p>
                    <div class="amenities">
                        ${bus.amenities.map(amenity => `<span class="amenity-tag">${amenity}</span>`).join('')}
                    </div>
                </div>
                <div class="price-section">
                    <div class="price">₹${bus.price}</div>
                    <p>per seat</p>
                </div>
            </div>
        `;

        busCard.addEventListener('click', () => selectBus(bus, busCard));
        busList.appendChild(busCard);
    });
}

function selectBus(bus, cardElement) {
    // Remove selection from other cards
    document.querySelectorAll('.bus-card').forEach(card => {
        card.classList.remove('selected');
    });

    // Select this card
    cardElement.classList.add('selected');
    selectedBus = bus;
    seatPrice = bus.price;

    // Enable select seats button
    document.getElementById('selectSeatsBtn').disabled = false;
}

function generateSeatMap() {
    const seatMap = document.getElementById('seatMap');
    seatMap.innerHTML = '';

    // Generate 32 seats (8 rows x 4 columns)
    const totalSeats = 32;
    const bookedSeats = generateRandomBookedSeats(totalSeats);

    for (let i = 1; i <= totalSeats; i++) {
        const seat = document.createElement('div');
        seat.className = 'seat';
        seat.textContent = i;
        seat.setAttribute('data-seat', i);

        if (bookedSeats.includes(i)) {
            seat.classList.add('booked');
        } else {
            seat.addEventListener('click', () => toggleSeat(seat, i));
        }

        seatMap.appendChild(seat);
    }
}

function generateRandomBookedSeats(totalSeats) {
    const bookedCount = Math.floor(totalSeats * 0.3); // 30% booked
    const bookedSeats = [];
    
    while (bookedSeats.length < bookedCount) {
        const randomSeat = Math.floor(Math.random() * totalSeats) + 1;
        if (!bookedSeats.includes(randomSeat)) {
            bookedSeats.push(randomSeat);
        }
    }
    
    return bookedSeats;
}

function toggleSeat(seatElement, seatNumber) {
    const requiredSeats = parseInt(searchData.passengerCount);

    if (seatElement.classList.contains('selected')) {
        // Deselect seat
        seatElement.classList.remove('selected');
        selectedSeats = selectedSeats.filter(seat => seat !== seatNumber);
    } else {
        // Select seat
        if (selectedSeats.length < requiredSeats) {
            seatElement.classList.add('selected');
            selectedSeats.push(seatNumber);
        } else {
            showMessage('searchMessage', `You can only select ${requiredSeats} seat(s)`, 'error');
            document.querySelector('.btn').classList.add('btn-shake');
            setTimeout(() => {
                document.querySelector('.btn').classList.remove('btn-shake');
            }, 500);
            return;
        }
    }

    updateSeatSummary();
}

function updateSeatSummary() {
    const selectedSeatsText = document.getElementById('selectedSeats');
    const totalPriceText = document.getElementById('totalPrice');

    selectedSeatsText.textContent = selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None';
    totalPriceText.textContent = selectedSeats.length * seatPrice;

    // Enable/disable proceed button
    const proceedBtn = document.getElementById('proceedToBookBtn');
    const requiredSeats = parseInt(searchData.passengerCount);
    proceedBtn.disabled = selectedSeats.length !== requiredSeats;
}

function confirmBooking() {
    AnimationUtils.showLoading();

    // Simulate booking process
    setTimeout(() => {
        const ticketId = generateTicketId();
        document.getElementById('confirmedTicketId').textContent = ticketId;

        // Generate booking summary
        const summary = generateBookingSummary(ticketId);
        document.getElementById('finalSummary').innerHTML = summary;

        AnimationUtils.hideLoading();
        showSection('confirmationSection');

        // Create success particles
        const rect = document.getElementById('confirmationSection').getBoundingClientRect();
        AnimationUtils.createParticles(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
            '#4ecdc4'
        );
    }, 2000);
}

function generateTicketId() {
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
    return `MJ-${year}-${random}`;
}

function generateBookingSummary(ticketId) {
    const cityNames = {
        mumbai: 'Mumbai',
        pune: 'Pune',
        bangalore: 'Bangalore',
        chennai: 'Chennai',
        hyderabad: 'Hyderabad',
        kurnool: 'Kurnool'
    };

    return `
        <div class="summary-row">
            <span>Ticket ID:</span>
            <span><strong>${ticketId}</strong></span>
        </div>
        <div class="summary-row">
            <span>Route:</span>
            <span>${cityNames[searchData.fromCity]} → ${cityNames[searchData.toCity]}</span>
        </div>
        <div class="summary-row">
            <span>Bus:</span>
            <span>${selectedBus.name} (${selectedBus.type})</span>
        </div>
        <div class="summary-row">
            <span>Travel Date:</span>
            <span>${formatDate(searchData.travelDate)}</span>
        </div>
        <div class="summary-row">
            <span>Departure:</span>
            <span>${selectedBus.departure}</span>
        </div>
        <div class="summary-row">
            <span>Seats:</span>
            <span>${selectedSeats.join(', ')}</span>
        </div>
        <div class="summary-row">
            <span>Passengers:</span>
            <span>${searchData.passengerCount}</span>
        </div>
        <div class="summary-row">
            <span><strong>Total Amount:</strong></span>
            <span><strong>₹${selectedSeats.length * seatPrice}</strong></span>
        </div>
    `;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

function downloadTicket() {
    // Create a simple ticket content
    const ticketContent = `
        🎫 MJ BUS SERVICES - E-TICKET 🎫
        =====================================
        
        Ticket ID: ${document.getElementById('confirmedTicketId').textContent}
        
        FROM: ${searchData.fromCity.toUpperCase()}
        TO: ${searchData.toCity.toUpperCase()}
        DATE: ${formatDate(searchData.travelDate)}
        
        BUS: ${selectedBus.name}
        TYPE: ${selectedBus.type}
        DEPARTURE: ${selectedBus.departure}
        
        SEATS: ${selectedSeats.join(', ')}
        PASSENGERS: ${searchData.passengerCount}
        
        TOTAL AMOUNT: ₹${selectedSeats.length * seatPrice}
        
        =====================================
        Thank you for choosing MJ Bus Services!
        Have a safe journey!
        
        For support: +91 98765 43210
    `;

    // Create and download file
    const element = document.createElement('a');
    const file = new Blob([ticketContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `MJ-Ticket-${document.getElementById('confirmedTicketId').textContent}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    // Show success message
    showMessage('searchMessage', 'Ticket downloaded successfully!', 'success');
}

function trackBus() {
    const ticketId = document.getElementById('ticketId').value;
    const mobileNumber = document.getElementById('mobileNumber').value;

    // Validation
    if (!ticketId || !mobileNumber) {
        showMessage('trackMessage', 'Please enter both Ticket ID and Mobile Number', 'error');
        return;
    }

    if (mobileNumber.length !== 10) {
        showMessage('trackMessage', 'Please enter a valid 10-digit mobile number', 'error');
        return;
    }

    AnimationUtils.showLoading();

    // Simulate tracking
    setTimeout(() => {
        AnimationUtils.hideLoading();
        
        if (ticketId.startsWith('MJ-')) {
            document.getElementById('trackingResult').style.display = 'block';
            showMessage('trackMessage', 'Bus tracking information found!', 'success');
            
            // Scroll to result
            AnimationUtils.smoothScroll(document.getElementById('trackingResult'));
        } else {
            showMessage('trackMessage', 'Invalid ticket ID or mobile number. Please check and try again.', 'error');
        }
    }, 1500);
}

function resetBooking() {
    selectedBus = null;
    selectedSeats = [];
    seatPrice = 0;
    searchData = {};
    
    // Reset forms
    document.querySelectorAll('input, select').forEach(input => {
        if (input.type !== 'date') {
            input.value = '';
        }
    });
    
    // Reset UI elements
    document.getElementById('selectSeatsBtn').disabled = true;
    document.getElementById('proceedToBookBtn').disabled = true;
    
    // Clear messages
    document.querySelectorAll('.message').forEach(msg => {
        msg.style.display = 'none';
    });
}

function showMessage(elementId, message, type) {
    const messageElement = document.getElementById(elementId);
    if (messageElement) {
        messageElement.textContent = message;
        messageElement.className = `message ${type}`;
        messageElement.style.display = 'block';
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            messageElement.style.display = 'none';
        }, 5000);
    }
}

// Add some extra interactive features
document.addEventListener('mousemove', (e) => {
    // Create subtle mouse trail effect for floating elements
    if (Math.random() < 0.02) {
        const trail = document.createElement('div');
        trail.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: rgba(255, 107, 107, 0.3);
            border-radius: 50%;
            pointer-events: none;
            z-index: -1;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            animation: trailFade 1s ease-out forwards;
        `;
        
        document.body.appendChild(trail);
        
        setTimeout(() => {
            if (trail.parentNode) {
                document.body.removeChild(trail);
            }
        }, 1000);
    }
});

// Add CSS for trail animation
const style = document.createElement('style');
style.textContent = `
    @keyframes trailFade {
        0% { opacity: 1; transform: scale(1); }
        100% { opacity: 0; transform: scale(0); }
    }
`;
document.head.appendChild(style);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.altKey) {
        switch(e.key) {
            case '1':
                e.preventDefault();
                navigateToPage('home');
                break;
            case '2':
                e.preventDefault();
                navigateToPage('booking');
                break;
            case '3':
                e.preventDefault();
                navigateToPage('track');
                break;
        }
    }
});

console.log('MJ Bus Services - Fully functional application loaded! 🚌');
console.log('Keyboard shortcuts: Alt+1 (Home), Alt+2 (Booking), Alt+3 (Track)');