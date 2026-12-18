// Read-only verification queries for MongoDB Atlas
// Select the OnlineRetail database before running.
// These queries do not modify or delete data.

db.Retail_Raw.countDocuments()
db.Retail_Cleaned.countDocuments()
db.Retail_Final.countDocuments()

// Invalid values in raw and final collections
db.Retail_Raw.countDocuments({ Quantity: { $lt: 0 } })
db.Retail_Raw.countDocuments({ UnitPrice: { $lte: 0 } })
db.Retail_Raw.countDocuments({ Quantity: { $lt: 0 }, UnitPrice: { $lte: 0 } })
db.Retail_Final.countDocuments({ Quantity: { $lt: 0 } })
db.Retail_Final.countDocuments({ UnitPrice: { $lte: 0 } })
db.Retail_Final.countDocuments({ CustomerID: null })
db.Retail_Final.countDocuments({ Description: null })
db.Retail_Final.countDocuments({ Country: null })

// Date range, numeric range and total revenue
db.Retail_Final.aggregate([
  { $group: {
      _id: null,
      earliestDate: { $min: "$InvoiceDate" },
      latestDate: { $max: "$InvoiceDate" },
      minimumQuantity: { $min: "$Quantity" },
      maximumQuantity: { $max: "$Quantity" },
      minimumPrice: { $min: "$UnitPrice" },
      maximumPrice: { $max: "$UnitPrice" },
      totalRevenue: { $sum: { $multiply: ["$Quantity", "$UnitPrice"] } },
      totalTransactions: { $sum: 1 }
  }}
])

// UK vs International revenue
db.Retail_Final.aggregate([
  { $group: {
      _id: { $cond: [{ $eq: ["$Country", "United Kingdom"] }, "UK", "International"] },
      revenue: { $sum: { $multiply: ["$Quantity", "$UnitPrice"] } }
  }}
])

// Exact duplicate excess-row check across all eight business fields
db.Retail_Final.aggregate([
  { $group: {
      _id: {
        InvoiceNo: "$InvoiceNo", StockCode: "$StockCode",
        Description: "$Description", Quantity: "$Quantity",
        UnitPrice: "$UnitPrice", InvoiceDate: "$InvoiceDate",
        CustomerID: "$CustomerID", Country: "$Country"
      },
      count: { $sum: 1 }
  }},
  { $match: { count: { $gt: 1 } } },
  { $group: { _id: null, duplicateRecords: { $sum: { $subtract: ["$count", 1] } } } }
])
