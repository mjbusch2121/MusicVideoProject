// Wait for the page to fully load
document.addEventListener('DOMContentLoaded', function() {
    
    // Get the button element
    var button = document.getElementById('animateBtn');
    
    // Get the title element
    var title = document.getElementById('title');
    
    // Add click event to the button
    button.addEventListener('click', function() {
        
        // Change the title color randomly
        var colors = ['#ff006e', '#00d4ff', '#ffbe0b', '#8338ec', '#3a86ff'];
        var randomColor = colors[Math.floor(Math.random() * colors.length)];
        title.style.color = randomColor;
        
        // Make the title grow and shrink (animation)
        title.style.transform = 'scale(1.2)';
        title.style.transition = 'all 0.3s ease';
        
        // Return to normal size after a moment
        setTimeout(function() {
            title.style.transform = 'scale(1)';
        }, 300);
        
    });
    
});