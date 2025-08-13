document.addEventListener('DOMContentLoaded', function() {
    const ctx = document.getElementById('sufficiencyChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Self-sufficient', 'Import Dependent'],
            datasets: [{
                data: [16.59, 83.41],
                backgroundColor: [
                    '#10B981',
                    '#F59E0B'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#1F2937',
                    titleFont: {
                        size: 13
                    },
                    bodyFont: {
                        size: 12
                    }
                }
            }
        }
    });
});
