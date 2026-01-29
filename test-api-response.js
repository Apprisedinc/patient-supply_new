const fetch = require('isomorphic-unfetch');

async function testAPI() {
    try {
        const response = await fetch('http://localhost:3000/api/cs');
        const data = await response.json();
        
        console.log('\n=== API Response ===');
        console.log('Status:', response.status);
        console.log('Total cases:', data.cases ? data.cases.length : 0);
        console.log('\nFirst 3 case studies:');
        
        if (data.cases && data.cases.length > 0) {
            data.cases.slice(0, 3).forEach((cs, i) => {
                console.log(`\n${i + 1}. ${cs.title || 'Untitled'}`);
                console.log('   - URL:', cs.url);
                console.log('   - Archived:', cs.archived);
                console.log('   - Has logo:', !!cs.logo);
                console.log('   - Has logowhite:', !!cs.logowhite);
                console.log('   - Full object keys:', Object.keys(cs).join(', '));
            });
        } else {
            console.log('No cases in response!');
            console.log('Full response:', JSON.stringify(data, null, 2));
        }
    } catch (error) {
        console.error('Error:', error.message);
    }
}

testAPI();
