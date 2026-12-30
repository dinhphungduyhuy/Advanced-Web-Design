async function fetchUserData() {
    try {
        const response = await fetch(
            'https://jsonplaceholder.typicode.com/users'
        );

        // Kiểm tra phản hồi
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const userData = await response.json();

        const menuContainer = document.getElementById('user-menu');

        // Duyệt dữ liệu và destructuring
        userData.forEach(({ id, name, email }) => {

            // Tạo phần tử card
            const card = document.createElement('div');
            card.className = 'card';

            // Tạo nội dung cho card
            card.innerHTML = `
                <h2>${name}</h2>
                <p><strong>Email:</strong> ${email}</p>
            `;

            // Thêm card vào container
            menuContainer.appendChild(card);
        });

    } catch (error) {
        console.error('Error fetching data:', error);
    }
}
document.addEventListener('DOMContentLoaded', fetchUserData);