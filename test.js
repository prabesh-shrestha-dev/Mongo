db.products.aggregate([
  {
    $match: {
      company: '64c23350e32f4a51b19b9238'
    }
  }
])

db.products.aggregate([
  {
    $group: {
      _id: '$company',
      totalProducts: {$sum: 1}
    }
  }
])

db.products.aggregate([
  {
    $match: {
      'company': ObjectId('64c23350e32f4a51b19b9238')
    }
  }
])

db.products.aggregate([
  {
    $group: {
      _id: {comp: '$company'},
      totalProducts: {$sum: 1}
    }
  }
])

db.products.aggregate([
  {
    $group: {
      _id: "$company",
      totalProducts: {$sum: 1},
      totalPrice: {$sum: '$price'}
    }
  }
])

// price > 900
// company $group
// sum price

db.products.aggregate([
  {
    $match: {
      price: {$gt: 900}
    }
  }, 
  {
    $group: {
      _id: '$company',
      totalProducts: {$sum: 1},
      totalPrice: {$sum: '$price'}
    }
  }
])

// find the quantity = 5, group them with same quantity and find the average price

db.sales.aggregate([
  {
    $match: {quantity: 5}
  },
  {
    $group: {
      _id: '$quantity',
      priceTotal: {$sum: '$price'},
      avgPrice: {$avg: '$price'}
    }
  }
])

db.products.aggregate([
  {
    $match: {
      price: {$gt: 499}
    }
  },
  {
    $group: {
      _id: '$category',
      totalPrice: {$sum: '$price'}
    }
  },
  {
    $sort: {
      totalPrice: 1
    }
  }
])

db.products.aggregate([
  {
    $match: {
      price: {$gt: 1200}
    }
  },
  {
    $project: {
      name: 1,
      price: 1,
      discountPrice: {$round: [{$multiply: ['$price', 0.8]}, 2]},
      _id: 0
    }
  }
])

db.products.aggregate([
  {
    $match: {
      price: {$gt: 1200}                                           
    }
  },
  {
    $unwind: '$colors'
  },
  {
    $group: {
      _id: '$price',
      allColors: {$push: '$colors'}
    }
  }
])

db.products.aggregate([
  {
    $match: {
      price: {$gt: 1200}                                           
    }
  },
  {
    $unwind: '$colors'
  },
  {
    $group: {
      _id: '$price',
      allColors: {$addToSet: '$colors'}
    }
  }
])

db.products.aggregate([
  {
    $project: {
      name: 1,
      colors: 1,
      numberOfColors: {$size: '$colors'}
    }
  }
])

db.products.aggregate([
  {
    $match: {
      colors: {$size: 3}
    }
  }
]).toArray().length

db.products.aggregate([
  {
    $match: {
      price: {$gt: 1200}
    }
  },
  {
    $unwind: '$colors'
  },
  {
    $group: {
      _id: '$price',
      colors: {$addToSet: '$colors'}
    }
  },
  {
    $project: {
      colors: 1,
      colorLength: {$size: '$colors'}
    }
  },
  {
    $sort: {_id: 1}
  },
  {
    $skip: 1
  },
  {
    $limit: 1
  }
])

db.col.aggregate([
  {
    $project: {
      name: 1,
      xValue: {
        $filter: {
          input: '$values',
          as: 'val',
          cond: {$gt: ['$$val', 30]}
        }
      }
    }
  },
  {
    $project: {
      name: 1,
      xValue: 1,
      xCount: {$size: '$xValue'}
    }
  }
])

db.col.aggregate([
  {
    $addFields: {
      field1: true,
      field2: '$name'
    }
  },
  {
    $sort: {name: 1}
  },
  {
    $skip: 1
  },
  {
    $limit: 3
  }
])