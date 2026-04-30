const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';
let authToken = '';
let testEmail = `test${Date.now()}@example.com`;

async function testAPI() {
    console.log('\n🧪 Starting API Tests...\n');
    console.log('📧 Test email:', testEmail);
    console.log('');

    // 1. Test Register
    console.log('1️⃣ Testing Register...');
    try {
        const registerRes = await axios.post(`${BASE_URL}/auth/register`, {
            username: 'testuser',
            email: testEmail,
            password: '123456'
        });
        console.log('   ✅ Register successful:', registerRes.data.message);
    } catch (error) {
        if (error.response?.data?.message === 'Email already exists') {
            console.log('   ⚠️ User already exists, trying login...');
        } else {
            console.log('   ❌ Register failed:', error.response?.data?.message || error.message);
        }
    }

    // 2. Test Login
    console.log('\n2️⃣ Testing Login...');
    try {
        const loginRes = await axios.post(`${BASE_URL}/auth/login`, {
            email: testEmail,
            password: '123456'
        });
        authToken = loginRes.data.token;
        console.log('   ✅ Login successful!');
        console.log('   👤 User:', loginRes.data.user.username);
    } catch (error) {
        console.log('   ❌ Login failed:', error.response?.data?.message || error.message);
        console.log('\n💡 Try creating a user first at: POST /api/auth/register');
        return;
    }

    // 3. Test Get Movies (Public)
    console.log('\n3️⃣ Testing GET /movies...');
    try {
        const moviesRes = await axios.get(`${BASE_URL}/movies`);
        console.log(`   ✅ Got ${moviesRes.data.length} movies`);
        if (moviesRes.data.length > 0) {
            console.log('   📽️ First movie:', moviesRes.data[0].title);
        }
    } catch (error) {
        console.log('   ❌ Failed:', error.message);
    }

    // 4. Test Create Movie (Protected)
    if (authToken) {
        console.log('\n4️⃣ Testing POST /movies (with auth)...');
        try {
            const newMovie = await axios.post(`${BASE_URL}/movies`, {
                title: 'Test Movie ' + Date.now(),
                description: 'This is a test movie created via API test',
                genre: 'Action',
                year: 2024,
                rating: 8.5,
                image_url: 'https://example.com/image.jpg'
            }, {
                headers: { Authorization: `Bearer ${authToken}` }
            });
            console.log('   ✅ Movie created successfully!');
            console.log('   🆔 Movie ID:', newMovie.data.id);
        } catch (error) {
            console.log('   ❌ Failed:', error.response?.data?.message || error.message);
        }
    }

    console.log('\n✅ API Testing Complete!');
    console.log('\n📋 Next steps:');
    console.log('   1. Start your frontend');
    console.log('   2. Connect to http://localhost:5000');
    console.log('   3. Test with Postman or browser');
}

// Run the test
testAPI().catch(console.error);