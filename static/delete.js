function fetchEmployees() {
    fetch('http://localhost:8000/api/list/')
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch');
            }
            return response.json();
        })
        .then(data => {
            let tbody = document.getElementById('employeeTableBody');
            tbody.innerHTML = '';

            data.forEach(e => {
                tbody.innerHTML += `
                    <tr>
                        <td>${e.id}</td>
                        <td>${e.first_name}</td>
                        <td>${e.last_name}</td>
                        <td>${e.email}</td>
                        <td>${e.contact}</td>
                        <td>${e.date_of_joining}</td>
                    </tr>
                `;
            });
        })
        .catch(() => {
            document.getElementById('errormessage').innerHTML = 'Error fetching employees';
        });
}


function handleDelete() {
    let id = document.getElementById('employeeId').value;
    if (!id) {
        document.getElementById('errormessage').innerHTML = 'Please enter an employee ID';
        return;
    }

    document.getElementById('errormessage').innerHTML = ''; 

    fetch(`http://localhost:8000/api/delete/${id}/`, {
        method: 'DELETE',
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to delete');
        }
        return response.json();
    })
    .then(() => {
        fetchEmployees();
        document.getElementById('employeeId').value = '';
    })
    .catch(() => {
        document.getElementById('errormessage').innerHTML = 'Error deleting employee';
        location.reload();
    });
}

fetchEmployees();
