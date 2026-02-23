// get add employee form and employee table from the dom
let form = document.getElementById('addForm');
let selectedTable = document.getElementById('employees');
let empCountOutput = document.getElementById('empCount');

// set a count variable to display next to employees header
let empCount = 0;

// add employee
form.addEventListener('submit', (e) => {
    // prevent form submission
    e.preventDefault();

    // get the values from the text boxes
    let empId = document.getElementById('id').value;
    let name = document.getElementById('name').value;
    let extension = document.getElementById('extension').value;
    let email = document.getElementById('email').value;
    let department = document.getElementById('department').value;

    // insert a new row at the end of the employees table
    let row = selectedTable.insertRow();

    // insert a cell for each item within the new row
    let cellID = row.insertCell();
    let cellName = row.insertCell();
    let cellExt = row.insertCell();
    let cellEmail = row.insertCell();
    let cellDept = row.insertCell();
    let cellDelete = row.insertCell();

    // append the text values as text nodes within the cells
    cellID.appendChild(document.createTextNode(empId));
    cellName.appendChild(document.createTextNode(name));
    cellExt.appendChild(document.createTextNode(extension));
    cellEmail.appendChild(document.createTextNode(email));
    cellDept.appendChild(document.createTextNode(department));

    // create the delete button
    let deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-danger btn-sm';
    deleteBtn.textContent = 'X';
    deleteBtn.addEventListener('click', (e) => {
        if (confirm('Are you sure you want to delete this employee?')) {
            let rowToDelete = e.target.closest('tr');
            selectedTable.deleteRow(rowToDelete.rowIndex);
            empCount--;
            empCountOutput.textContent = `(${empCount})`;
        }
    });
    cellDelete.appendChild(deleteBtn);

    // reset the form
    form.reset();

    // set focus back to the id text box
    document.getElementById('id').focus();

    // increment the number of employees in the table
    empCount++;
    empCountOutput.textContent = `(${empCount})`;
});

// delete employee - handled by click listener on each delete button above