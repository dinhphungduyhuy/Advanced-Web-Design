async function fetchUserData() {
    try {
        const response = await fetch(
            'https://jsonplaceholder.typicode.com/users'
        );

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const userData = await response.json();

        // Dùng destructuring để lấy dữ liệu
        userData.forEach(({ id, name, email }) => {
            console.log(`ID: ${id}`);
            console.log(`Name: ${name}`);
            console.log(`Email: ${email}`);
            console.log('-------------------------');
        });

    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

fetchUserData();