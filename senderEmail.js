let nodemailer = require('nodemailer');

let transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'mahdibenalaya566@gmail.com',
    pass: ''
  }
});

let mailOptions = {
  from: 'mahdibenalaya566@gmail.com',
  to: 'zakariaznaidi19@gmail.com',
  subject: 'Sending Email using Node.js',

};

transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});