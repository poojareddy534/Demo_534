document.getElementById('regForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const msgBox = document.getElementById('message');
    
    msgBox.textContent = `Welcome, ${username}! Registration successful.`;
    
    // Clear the form fields
    document.getElementById('regForm').reset();
});