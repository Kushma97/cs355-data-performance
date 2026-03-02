const express = require('express');
const nedb = require("nedb-promises");

const app = express();
const db = nedb.create('myfile.jsonl');

app.use(express.static('public'));
app.get('/hits/:pageID', async (req, res) => {
  const pageID = req.params.pageID;
  let record = await db.findOne({ pageID: pageID });

  if (!record) {
    record = { pageID: pageID, hits: 1 };
    await db.insert(record);
  } else {
    record.hits += 1;
    await db.update({ _id: record._id }, record);
  }

  res.json({ pageID: pageID, hits: record.hits });
});
app.use((req, res) => {
  res.status(404).send('Invalid URL.');
});
app.listen(3000, () => console.log('server started…'));