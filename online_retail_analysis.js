/*
 Online Retail Sales Analysis — MongoDB aggregation queries
 Collection: Retail_Final
 Fields observed in the MongoDB screenshots:
 InvoiceNo, StockCode, Description, Quantity, UnitPrice,
 InvoiceDate, CustomerID, Country

 IMPORTANT:
 - This is a READ-ONLY analysis script. It does not drop, delete, import,
   or modify any collection.
 - Run after selecting the database that contains Retail_Final:
       use OnlineRetail
 - If your database has a different name, select that database first.
 - Revenue is calculated as Quantity * UnitPrice.
*/

const retail = db.getCollection("Retail_Final");

// 1. Verify collection and inspect a sample document
print("Retail_Final document count:");
print(retail.countDocuments());

print("Sample document:");
printjson(retail.findOne());

// 2. Overall revenue and UK revenue contribution
const overallRevenue = retail.aggregate([
  {
    $group: {
      _id: null,
      totalRevenue: {
        $sum: { $multiply: ["$Quantity", "$UnitPrice"] }
      },
      ukRevenue: {
        $sum: {
          $cond: [
            { $eq: ["$Country", "United Kingdom"] },
            { $multiply: ["$Quantity", "$UnitPrice"] },
            0
          ]
        }
      }
    }
  },
  {
    $project: {
      _id: 0,
      totalRevenue: 1,
      ukRevenue: 1,
      ukRevenuePercentage: {
        $round: [
          {
            $multiply: [
              { $divide: ["$ukRevenue", "$totalRevenue"] },
              100
            ]
          },
          2
        ]
      }
    }
  }
]).toArray();

print("Overall and UK revenue:");
printjson(overallRevenue);

// 3. Top 10 countries by revenue
const topCountries = retail.aggregate([
  {
    $group: {
      _id: "$Country",
      revenue: {
        $sum: { $multiply: ["$Quantity", "$UnitPrice"] }
      }
    }
  },
  { $sort: { revenue: -1 } },
  { $limit: 10 },
  {
    $project: {
      _id: 0,
      country: "$_id",
      revenue: 1
    }
  }
]).toArray();

print("Top 10 countries by revenue:");
printjson(topCountries);

// 4. Monthly revenue trend
const monthlyRevenue = retail.aggregate([
  {
    $group: {
      _id: {
        year: { $year: "$InvoiceDate" },
        month: { $month: "$InvoiceDate" }
      },
      revenue: {
        $sum: { $multiply: ["$Quantity", "$UnitPrice"] }
      }
    }
  },
  { $sort: { "_id.year": 1, "_id.month": 1 } },
  {
    $project: {
      _id: 0,
      year: "$_id.year",
      month: "$_id.month",
      revenue: 1
    }
  }
]).toArray();

print("Monthly revenue:");
printjson(monthlyRevenue);

// 5. Top 10 products by revenue
// Excludes postage/manual adjustment records using the same categories
// visible in the dashboard's chart description.
const topProducts = retail.aggregate([
  {
    $match: {
      Description: {
        $not: /POSTAGE|MANUAL/i
      }
    }
  },
  {
    $group: {
      _id: {
        stockCode: "$StockCode",
        description: "$Description"
      },
      totalQuantity: { $sum: "$Quantity" },
      totalRevenue: {
        $sum: { $multiply: ["$Quantity", "$UnitPrice"] }
      },
      invoiceCount: { $sum: 1 }
    }
  },
  { $sort: { totalRevenue: -1 } },
  { $limit: 10 },
  {
    $project: {
      _id: 0,
      productName: "$_id.description",
      stockCode: "$_id.stockCode",
      totalQuantity: 1,
      totalRevenue: { $round: ["$totalRevenue", 2] },
      invoiceCount: 1
    }
  }
]).toArray();

print("Top 10 products by revenue:");
printjson(topProducts);

// 6. UK vs International revenue contribution
const regionRevenue = retail.aggregate([
  {
    $group: {
      _id: {
        $cond: [
          { $eq: ["$Country", "United Kingdom"] },
          "United Kingdom",
          "International"
        ]
      },
      totalRevenue: {
        $sum: { $multiply: ["$Quantity", "$UnitPrice"] }
      }
    }
  },
  { $sort: { totalRevenue: -1 } },
  {
    $project: {
      _id: 0,
      region: "$_id",
      totalRevenue: { $round: ["$totalRevenue", 2] }
    }
  }
]).toArray();

print("UK vs International revenue:");
printjson(regionRevenue);
