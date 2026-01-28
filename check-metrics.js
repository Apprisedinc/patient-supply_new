const {MongoClient} = require('mongodb');

MongoClient.connect('mongodb://localhost:27017/apprised-dashboard', {useUnifiedTopology: true}, async (err, client) => {
    if(err) {
        console.log('Error:', err.message);
        process.exit(1);
    }
    
    const db = client.db('apprised-dashboard');
    const cases = await db.collection('casestudies').find({}).toArray();
    
    console.log('\n=== Case studies with metrics ===\n');
    
    cases.forEach(c => {
        if(c.number1 || c.number2 || c.number3) {
            console.log(`${c.title} (${c.url}):`);
            if(c.number1) {
                console.log(`  Metric 1: ${c.number1}${c.symbol1 || ''} - Text: "${c.text1 || 'N/A'}" - Blue: "${c.bluetext1 || 'N/A'}"`);
            }
            if(c.number2) {
                console.log(`  Metric 2: ${c.number2}${c.symbol2 || ''} - Text: "${c.text2 || 'N/A'}" - Blue: "${c.bluetext2 || 'N/A'}"`);
            }
            if(c.number3) {
                console.log(`  Metric 3: ${c.number3}${c.symbol3 || ''} - Text: "${c.text3 || 'N/A'}" - Blue: "${c.bluetext3 || 'N/A'}"`);
            }
            console.log('');
        }
    });
    
    client.close();
});

