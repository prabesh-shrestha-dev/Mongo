const mongoose = require('mongoose');

// const uri = 'mongodb://127.0.0.1/shop';

const uri = 'mongodb+srv://prabeshshrestha0112_db_user:ray%26tota%23duo143@cluster0.fqdbjag.mongodb.net/shop?appName=Cluster0';

mongoose.connect(uri);

// we need to create a schema
const productSchema = new mongoose.Schema({
  name: String,
  company: String,
  price: Number,
  colors: [String],
  image: String,
  category: String,
  isFeatured: Boolean
});

// we need to now create a model
const Product = mongoose.model('Product', productSchema);

// 2nd step while inserting the data
const data1 = {
  name: 'Mortein',
  company: 'Random',
  price: 299,
  colors: [ '#ffffff', '#ffcc00', '#cc9900' ],
  image: '/images/product-mortein.png',
  category: 'kirana',
  isFeatured: true
}

const main = async () => {
  try {
    // 2: insert documents
    // await Product.create(data1);
    // const data = await Product.find({name: 'Mortein'});
    // console.log(data);

    // 3: update query
    // await Product.updateMany(
    //   {name: 'Mortein', price: 299}, 
    //   {$set: {price: 2499}}
    // );

    // const data = await Product.find({price: 2499});
    // console.log(data);

    // 4: Delete query
    await Product.deleteMany(
      {name: 'Mortein'}
    );
    const data = await Product.find({name: 'Mortein'});
    console.log(data);

  } catch (error) {
    console.log(error);
  } finally {
    mongoose.connection.close();
  }
};

main();