document.getElementById('submitButton').addEventListener('click', async () => {
   
    const first = document.getElementById('firstname').value.trim();
    const last = document.getElementById('lastname').value.trim();
    const Email = document.getElementById('email').value.trim();
    const Password = document.getElementById('password').value;
    const Contact = document.getElementById('contact').value.trim();
    const date = document.getElementById('dateofjoining').value;

    if (!first|| !last || !Email || !Password || !Contact|| !date) {
        alert('Please fill all the fields');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(Email)) {
        alert('Please enter a valid email address');
        return;
    }   

    const contactRegex = /^\d{10}$/;
    if (!contactRegex.test(Contact)) {
        alert('Please enter a valid 10-digit contact number');
        return;
    }



    const formData = {
        first_name: first,
        last_name: last,
        email: Email,
        password: Password,
        contact:Contact,
        date_of_joining: date,
    };

    try {
        const response = await fetch('http://localhost:8000/api/register/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCSRFToken()
            },
            body: JSON.stringify(formData),
        });

        const result = await response.json();
        if (response.ok) {
            alert('Registration successful!');
            window.location.reload();
            
        
        } else {
            console.log('Errors:', result);
            alert(result.message || 'Registration failed. Please try again.');
        }

    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred. Please try again.');
    }
})

function getCSRFToken() {
    let name = "csrftoken=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let cookies = decodedCookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
      let c = cookies[i].trim();
      if (c.indexOf(name) === 0) return c.substring(name.length, c.length);
    }
    return "";
  }


document.getElementById('signinButton').addEventListener('click', () => {
    console.log('Sign In button clicked'); 
    window.location.href = '/login/'; 
});