const { MongoClient, ObjectId } = require('mongodb');
const fs = require('fs');
const path = require('path');

const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
const dbName = "apprised-dashboard";

async function exportConversations() {
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true
  });
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db(dbName);
    const ticketsCol = db.collection('tickets');
    const messagesCol = db.collection('messages');
    const usersCol = db.collection('users');
    
    // Get all tickets
    const tickets = await ticketsCol.find({}).sort({ dateAdded: -1 }).toArray();
    console.log(`Found ${tickets.length} tickets`);
    
    // Get all messages
    const allMessages = await messagesCol.find({}).sort({ dateAdded: 1 }).toArray();
    console.log(`Found ${allMessages.length} messages`);
    
    // Get all users for reference
    const users = await usersCol.find({}).toArray();
    const userMap = {};
    users.forEach(user => {
      userMap[user._id.toString()] = {
        name: user.name,
        username: user.username,
        email: user.email
      };
    });
    
    // Organize conversations
    const conversations = [];
    
    for (const ticket of tickets) {
      // Get author info
      const authorId = ticket.user ? ticket.user.toString() : null;
      const author = authorId ? userMap[authorId] : { name: 'Unknown', username: 'unknown' };
      
      // Get messages for this ticket
      const ticketMessages = allMessages.filter(msg => 
        msg.pid && msg.pid.toString() === ticket._id.toString()
      );
      
      // Format conversation
      const conversation = {
        ticketId: ticket._id.toString(),
        title: ticket.title || 'No title',
        details: ticket.details || '',
        category: ticket.category || 'Unknown',
        urgency: ticket.urgency || 'Unknown',
        status: ticket.status || 'Unknown',
        dateCreated: ticket.dateAdded || ticket.dateAdded,
        author: {
          name: author.name,
          username: author.username,
          email: author.email
        },
        attachment: ticket.attachment || null,
        messages: ticketMessages.map(msg => {
          const msgAuthorId = msg.user ? msg.user.toString() : null;
          const msgAuthor = msgAuthorId ? userMap[msgAuthorId] : { name: 'Unknown', username: 'unknown' };
          
          return {
            messageId: msg._id.toString(),
            message: msg.message || '',
            dateAdded: msg.dateAdded || msg.dateAdded,
            author: {
              name: msgAuthor.name,
              username: msgAuthor.username,
              email: msgAuthor.email
            },
            attachment: msg.attachment || null
          };
        })
      };
      
      conversations.push(conversation);
    }
    
    // Create output object
    const output = {
      exportedAt: new Date().toISOString(),
      totalTickets: tickets.length,
      totalMessages: allMessages.length,
      conversations: conversations
    };
    
    // Write to JSON file
    const outputPath = path.join(__dirname, 'conversations-export.json');
    fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));
    console.log(`\n✅ Exported ${conversations.length} conversations to: ${outputPath}`);
    
    // Also create a readable text file
    const textPath = path.join(__dirname, 'conversations-readable.txt');
    let textContent = `CONVERSATIONS EXPORT\n`;
    textContent += `===================\n`;
    textContent += `Exported: ${output.exportedAt}\n`;
    textContent += `Total Tickets: ${output.totalTickets}\n`;
    textContent += `Total Messages: ${output.totalMessages}\n\n`;
    textContent += `${'='.repeat(80)}\n\n`;
    
    conversations.forEach((conv, index) => {
      textContent += `CONVERSATION #${index + 1}\n`;
      textContent += `${'-'.repeat(80)}\n`;
      textContent += `Ticket ID: ${conv.ticketId}\n`;
      textContent += `Title: ${conv.title}\n`;
      textContent += `Status: ${conv.status}\n`;
      textContent += `Category: ${conv.category}\n`;
      textContent += `Urgency: ${conv.urgency}\n`;
      textContent += `Created: ${conv.dateCreated}\n`;
      textContent += `Author: ${conv.author.name} (${conv.author.username})\n`;
      if (conv.attachment) {
        textContent += `Attachment: ${conv.attachment}\n`;
      }
      textContent += `\nDetails:\n${conv.details}\n\n`;
      
      if (conv.messages.length > 0) {
        textContent += `MESSAGES (${conv.messages.length}):\n`;
        textContent += `${'-'.repeat(80)}\n`;
        conv.messages.forEach((msg, msgIndex) => {
          textContent += `\n[Message ${msgIndex + 1}] - ${msg.dateAdded}\n`;
          textContent += `From: ${msg.author.name} (${msg.author.username})\n`;
          textContent += `Message: ${msg.message}\n`;
          if (msg.attachment) {
            textContent += `Attachment: ${msg.attachment}\n`;
          }
        });
      } else {
        textContent += `No messages in this conversation.\n`;
      }
      
      textContent += `\n${'='.repeat(80)}\n\n`;
    });
    
    fs.writeFileSync(textPath, textContent);
    console.log(`✅ Created readable text file: ${textPath}`);
    
    // Print summary
    console.log(`\n📊 SUMMARY:`);
    console.log(`   - Open tickets: ${conversations.filter(c => c.status === 'Open').length}`);
    console.log(`   - Closed tickets: ${conversations.filter(c => c.status === 'Closed').length}`);
    console.log(`   - Tickets with messages: ${conversations.filter(c => c.messages.length > 0).length}`);
    console.log(`   - Tickets without messages: ${conversations.filter(c => c.messages.length === 0).length}`);
    
  } catch (err) {
    console.error('Error:', err.message);
    console.error(err.stack);
  } finally {
    await client.close();
  }
}

exportConversations();






