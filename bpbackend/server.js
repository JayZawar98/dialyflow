const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const authRoute = require('./routes/auth.route');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.json({ message: 'BP Backend is running' });
});

app.use('/api/auth', authRoute);
app.use('/api/bookings', require('./routes/booking.route'));

app.listen(port, () => {
  console.log(`BP Backend listening on http://localhost:${port}`);
});
