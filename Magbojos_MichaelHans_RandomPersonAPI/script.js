const getUserBtn = document.getElementById('getUserBtn');
const getMultipleUsersBtn = document.getElementById('getMultipleUsersBtn');
const userInfoDiv = document.getElementById('userInfo');
const loadingSpinner = document.getElementById('loadingSpinner');

function showSpinner() {
    loadingSpinner.style.display = "block";
    userInfoDiv.innerHTML = "";
}

function hideSpinner() {
    loadingSpinner.style.display = "none";
}

/**
 * Displays an error message in the userInfo container.
 * @param {string} message - The error message to display.
 */
function displayError(message) {
    hideSpinner();
    console.error(message);
    userInfoDiv.innerHTML = `<p style='color:red;'>${message}</p>`;
}

async function fetchRandomUser() {
    try {
        showSpinner();

        const response = await fetch('https://randomuser.me/api/');
        if (!response.ok) {
            throw new Error(`Failed to fetch user. Status: ${response.status}`);
        }
        const data = await response.json();
        const user = data.results[0];

        console.log("Single User Data Received:", user);

        hideSpinner();

        userInfoDiv.innerHTML = `
            <div class="user-card" style="max-width: 300px; margin: auto; text-align: center;">
                <img src="${user.picture.large}" alt="Profile of ${user.name.first}">
                <p>
                    <strong>First Name:</strong> ${user.name.first} <br>
                    <strong>Last Name:</strong> ${user.name.last} <br>
                    <strong>Email:</strong> <em>${user.email}</em> <br>
                    <strong>City:</strong> ${user.location.city} <br>
                    <strong>Country:</strong> ${user.location.country}
                </p>
            </div>
        `;
    } catch (error) {
        displayError(error.message);
    }
}

async function fetchMultipleUsers(count = 6) {
    try {
        showSpinner();

        const response = await fetch(`https://randomuser.me/api/?results=${count}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch users. Status: ${response.status}`);
        }
        const data = await response.json();

        console.log("Multiple Users Data Received:", data.results);

        hideSpinner();

        const usersHTML = data.results.map(user => `
            <div class="user-card">
                <img src="${user.picture.medium}" alt="Profile of ${user.name.first}">
                <p>
                    <strong>First Name:</strong> ${user.name.first}<br>
                    <strong>Last Name:</strong> ${user.name.last}<br>
                    <strong>Email:</strong> <em>${user.email}</em><br>
                    <strong>City:</strong> ${user.location.city}<br>
                    <strong>Country:</strong> ${user.location.country}
                </p>
            </div>
        `).join("");

        userInfoDiv.innerHTML = `<div class="user-list">${usersHTML}</div>`;
    } catch (error) {
        displayError(error.message);
    }
}

getUserBtn.addEventListener('click', fetchRandomUser);
getMultipleUsersBtn.addEventListener('click', () => fetchMultipleUsers(6));
