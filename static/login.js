async function handleLogin() {
    console.log('Login button clicked');


    const email = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorMessage = document.getElementById('errormessage');
    
    if(!email || !password) {
        errorMessage.textContent = 'Please enter both email and password';
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errorMessage.textContent = 'Please enter a valid email address';
        return;
    }
    
     fetch('http://localhost:8000/api/list/')
        .then(response => response.json())
        .then(data => {
            const user = data.find(user => user.email === email && user.password === password);
        

        if(user) {
            window.location.href = '/delete/';
        } else {
            errorMessage.textContent = 'Invalid email or password';
        }

        })

.catch(error => {
            console.error('Error:', error);
        });
    
    }   
    