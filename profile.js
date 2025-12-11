// TASK 1: UPDATE NAME
        document.getElementById("updateNameBtn").addEventListener("click", function () {
            let newName = prompt("Enter new name:");
            if (newName) {
                document.getElementById("profileName").textContent = newName;
            }
        });

        // TASK 1: UPDATE ROLE
        document.getElementById("updateRoleBtn").addEventListener("click", function () {
            let newRole = prompt("Enter new role:");
            if (newRole) {
                document.getElementById("profileRole").textContent = newRole;
            }
        });

        // TASK 2: TOGGLE ACTIVE STATUS
        document.getElementById("toggleStatusBtn").addEventListener("click", function () {
            document.getElementById("profileCard").classList.toggle("active-status");
        });

        // TASK 3: CHANGE PROFILE IMAGE
        document.getElementById("changeImageBtn").addEventListener("click", function () {
            let newImg = prompt("Enter new image URL:");
            if (newImg) {
                document.getElementById("profileImage").src = newImg;
            }
        });