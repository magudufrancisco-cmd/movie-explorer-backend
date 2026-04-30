require('dotenv').config();
const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';
let authToken = '';

async function testAPI() {
    console.log('🧪 Starting API Tests...\n');

    // 1. Test Register
    console.log('1️⃣ Testing Register...');
    try {
        const registerRes = await axios.post(`${BASE_URL}/auth/register`, {
            username: 'testuser_' + Date.now(),
            email: `test${Date.now()}@example.com`,
            password: '123456'
        });
        console.log('   ✅ Register successful:', registerRes.data.message);
    } catch (error) {
        console.log('   ⚠️ Register:', error.response?.data?.message || error.message);
    }

    // 2. Test Login
    console.log('\n2️⃣ Testing Login...');
    try {
        const loginRes = await axios.post(`${BASE_URL}/auth/login`, {
            email: 'test@example.com',
            password: '123456'
        });
        authToken = loginRes.data.token;
        console.log('   ✅ Login successful, token received');
    } catch (error) {
        console.log('   ⚠️ Login failed, create a user first');
    }

    // 3. Test Get Movies (Public)
    console.log('\n3️⃣ Testing GET /movies...');
    try {
        const moviesRes = await axios.get(`${BASE_URL}/movies`);
        console.log(`   ✅ Got ${moviesRes.data.length} movies`);
    } catch (error) {
        console.log('   ❌ Failed:', error.message);
    }

    // 4. Test Create Movie (Protected)
    if (authToken) {
        console.log('\n4️⃣ Testing POST /movies (with auth)...');
        try {
            const newMovie = await axios.post(`${BASE_URL}/movies`, {
                title: 'Test Movie',
                description: 'This is a test movie',
                genre: 'Action',
                year: 2024,
                rating: 8.5,
                image_url: 'https://example.com/image.jpg'
            }, {
                headers: { Authorization: `Bearer ${authToken}` }
            });
            console.log('   ✅ Movie created successfully');
        } catch (error) {
            console.log('   ❌ Failed:', error.response?.data?.message || error.message);
        }
    }

    console.log('\n✅ API Testing Complete!');
}

testAPI();