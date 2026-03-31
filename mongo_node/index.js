const { MongoClient, ObjectId } = require('mongodb');

const uri = 'mongodb://127.0.0.1';
const client = new MongoClient(uri);

const dbName = 'shop';

const data1 = {
  _id: new ObjectId('69c2dd94921fec5e24fd222d'),
  name: 'Mortein',
  company: 'Random',
  price: 299,
  colors: [ '#ffffff', '#ffcc00', '#cc9900' ],
  image: '/images/product-mortein.png',
  category: 'kirana',
  isFeatured: true
}

const main = async () => {
  await client.connect();
  console.log('Connected successfully to server.');
  const db = client.db(dbName);
  const collection = db.collection('products');
  await collection.insertOne(data1);
  const data = (await collection.find({ name: 'Mortein' }).toArray());
  console.log(data);
  return 'done';
}

main()
  .then(() => console.log('Documents retrieved.'))
  .catch((e) => console.log(e))
  .finally(() => client.close());