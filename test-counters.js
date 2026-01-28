const {MongoClient} = require('mongodb');

MongoClient.connect('mongodb://localhost:27017/apprised-dashboard', {useUnifiedTopology: true}, async (err, client) => {
    if(err) {
        console.log('Error:', err.message);
        process.exit(1);
    }
    
    const db = client.db('apprised-dashboard');
    
    // Test Fresh Wall Paint
    const fwp = await db.collection('casestudies').findOne({url: 'freshwallpaint'});
    console.log('\n=== Fresh Wall Paint Counter Objects ===\n');
    
    const caseData = fwp;
    const counters = [
        { id: 1, type: caseData.bluetext1 || "", title: caseData.text1 || "", end: caseData.number1 || 0, postFix: caseData.symbol1 || "", desc: "", icon: caseData.icon1 || "" },
        { id: 2, type: caseData.bluetext2 || "", title: caseData.text2 || "", end: caseData.number2 || 0, postFix: caseData.symbol2 || "", desc: "", icon: caseData.icon2 || "" },
        { id: 3, type: caseData.bluetext3 || "", title: caseData.text3 || "", end: caseData.number3 || 0, postFix: caseData.symbol3 || "", desc: "", icon: caseData.icon3 || "" },
    ];
    
    console.log('All counters:', JSON.stringify(counters, null, 2));
    
    // Simulate the filter logic
    const validCounters = counters.filter(counter => {
        const hasValue = counter.end && counter.end > 0;
        const hasTitle = counter.title && counter.title.trim() !== "";
        const isValid = hasValue && hasTitle;
        console.log(`\nCounter ${counter.id}: hasValue=${hasValue}, hasTitle=${hasTitle}, isValid=${isValid}`);
        return isValid;
    });
    
    console.log(`\nValid counters: ${validCounters.length}`);
    console.log(JSON.stringify(validCounters, null, 2));
    
    client.close();
});

