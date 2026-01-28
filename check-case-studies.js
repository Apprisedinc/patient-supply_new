const {MongoClient} = require('mongodb');

MongoClient.connect('mongodb://localhost:27017/apprised-dashboard', {useUnifiedTopology: true}, async (err, client) => {
    if(err) {
        console.log('Error:', err.message);
        process.exit(1);
    }
    
    const db = client.db('apprised-dashboard');
    const cases = await db.collection('casestudies').find({}).toArray();
    
    console.log(`\n=== Found ${cases.length} case studies ===\n`);
    
    cases.forEach((c, i) => {
        console.log(`\n${i+1}. ${c.title || 'Untitled'}:`);
        console.log(`   URL: ${c.url || 'N/A'}`);
        console.log(`   Logo: ${c.logo || 'N/A'}`);
        console.log(`   BG Image: ${c.bgimg || 'N/A'}`);
        console.log(`   Full Page Desktop: ${c.fullpagedesktop || 'N/A'}`);
        console.log(`   Screen1: ${c.screen1 || 'N/A'}`);
        console.log(`   Screen2: ${c.screen2 || 'N/A'}`);
        console.log(`   Screen3: ${c.screen3 || 'N/A'}`);
        console.log(`   Screen4: ${c.screen4 || 'N/A'}`);
        console.log(`   Metrics:`);
        console.log(`     - Number1: ${c.number1 || 'N/A'}, Text1: ${c.text1 || 'N/A'}, Symbol1: ${c.symbol1 || 'N/A'}`);
        console.log(`     - Number2: ${c.number2 || 'N/A'}, Text2: ${c.text2 || 'N/A'}, Symbol2: ${c.symbol2 || 'N/A'}`);
        console.log(`     - Number3: ${c.number3 || 'N/A'}, Text3: ${c.text3 || 'N/A'}, Symbol3: ${c.symbol3 || 'N/A'}`);
    });
    
    client.close();
});

