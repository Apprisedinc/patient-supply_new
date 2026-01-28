export default function (req, res) {
    require('dotenv').config()
    
    let nodemailer = require('nodemailer')
    const transporter = nodemailer.createTransport({
      port: 465,
      host: "smtp.yandex.com",
      auth: {
        user: "no-reply@apprised.net",
        pass: process.env.emailpassword,
      }, 
      secure: true,
    }) 

    const mailData = {
      from: 'no-reply@apprised.net',
      to: 'hudson@apprisedmarketing.com',
      subject: `Contact Form - New message from ${req.body.name}`,
      text: `Name: ${req.body.name} \n Email: ${req.body.email} \n Phone: ${req.body.phone} \n\n Message\n ${req.body.message}`,
      html: `<p>Name: ${req.body.name}</p><p>Email: ${req.body.email}</p><p>Phone: ${req.body.phone}</p><p> Message</p><p>${req.body.message}</p>`,
    }

  
    transporter.sendMail(mailData, function (err, info) {
      if(err)
        res.json({"sent": false, "message": err});
      else
        res.json({"sent": true});

    }) 
  }
  