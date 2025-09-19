Employee CRUD Application
A simple Employee Management System built with Django and Django REST Framework for the backend, and HTML, CSS, and JavaScript for the frontend. This application allows users to perform CRUD operations (Create, Read, Update, Delete) on employee records via a web interface.
Features

List Employees: View all employees in a table with details like ID, first name, last name, email, contact, and date of joining.
Delete Employee: Remove an employee record by entering their ID.
API-Driven: Uses Django REST Framework to provide RESTful API endpoints.
(Note: Create and Update features may be available in the backend but are not fully implemented in the provided frontend code.)

Technologies Used

Backend:
Python 3.8+
Django 4.0+
Django REST Framework
SQLite (default database)


Frontend:
HTML
CSS
JavaScript (for API calls and DOM manipulation)


Tools:
Git
Virtualenv



Installation

Clone the Repository:
git clone https://github.com/Shreshtha03/Employee-CRUD-using-Django.git
cd Employee-CRUD-using-Django


Set Up Virtual Environment:
python -m venv venv
source venv/bin/activate  # Linux/Mac
venv\Scripts\activate     # Windows


Install Dependencies:
pip install -r requirements.txt


Apply Migrations:
python manage.py migrate


Run the Server:
python manage.py runserver

Open http://localhost:8000 in your browser.


API Endpoints



Method
Endpoint
Description



GET
/api/list/
Fetch all employees


DELETE
/api/delete/<id>/
Delete an employee by ID


Usage

View Employees: On page load, the table displays employee data fetched from /api/list/.
Delete Employee: Enter an employee ID and click "Delete" to remove the record. The table updates automatically.
Error Handling: Displays error messages for invalid IDs or failed API requests.

Future Improvements

Add frontend support for creating and updating employee records.
Implement user authentication for secure access.
Add a loading indicator during API calls.
Enhance UI with a CSS framework like Bootstrap.

Contributing

Fork the repository.
Create a branch: git checkout -b feature/your-feature.
Commit changes: git commit -m "Add feature".
Push to the branch: git push origin feature/your-feature.
Open a Pull Request.

License
MIT License. See LICENSE for details.
Contact

GitHub: Shreshtha03

