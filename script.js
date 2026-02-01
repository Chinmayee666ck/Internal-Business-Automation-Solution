let programs = [];
let currentId = 1;

// CREATE
function addProgram() {
    const name = document.getElementById("programName").value.trim();
    const trainer = document.getElementById("trainerName").value.trim();

    if (name === "" || trainer === "") {
        alert("Please fill all fields");
        return;
    }

    programs.push({
        id: currentId++,
        name: name,
        trainer: trainer
    });

    clearInputs();
    displayPrograms();
}

// READ
function displayPrograms() {
    const table = document.getElementById("programTable");
    table.innerHTML = "";

    programs.forEach((program, index) => {
        table.innerHTML += `
            <tr>
                <td>${program.id}</td>
                <td>${program.name}</td>
                <td>${program.trainer}</td>
                <td>
                    <button onclick="editProgram(${index})">Edit</button>
                    <button onclick="deleteProgram(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

// UPDATE
function editProgram(index) {
    const newName = prompt("Enter new program name:", programs[index].name);
    const newTrainer = prompt("Enter new trainer name:", programs[index].trainer);

    if (newName && newTrainer) {
        programs[index].name = newName;
        programs[index].trainer = newTrainer;
        displayPrograms();
    }
}

// DELETE
function deleteProgram(index) {
    programs.splice(index, 1);
    displayPrograms();
}

function clearInputs() {
    document.getElementById("programName").value = "";
    document.getElementById("trainerName").value = "";
}
