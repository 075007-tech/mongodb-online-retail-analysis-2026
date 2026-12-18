# Online Retail Sales Analysis using MongoDB

A MongoDB-based analysis of the UCI Online Retail transaction dataset. The project examines revenue concentration by geography, monthly sales patterns and product performance using MongoDB aggregation pipelines and MongoDB Charts.

## Project summary

| Metric | Result |
|---|---:|
| Raw records | 541,909 |
| Cleaned records | 530,103 |
| Final records (`Retail_Final`) | 524,877 |
| Total line revenue | £10,631,048.74 |
| UK revenue contribution | 84.57% |
| International revenue contribution | 15.43% |
| Final date range | 1 Dec 2010 – 9 Dec 2011 |

Revenue is calculated as `Quantity × UnitPrice`. It represents gross line value, not profit.

## Dataset

- **Name:** Online Retail
- **Source:** UCI Machine Learning Repository
- **Original creator:** Daqing Chen
- **Period in final collection:** 1 December 2010 to 9 December 2011
- **MongoDB database:** `OnlineRetail`
- **Collections:** `Retail_Raw`, `Retail_Cleaned`, `Retail_Final`

The raw CSV is not included in this repository. Obtain it from the UCI Machine Learning Repository and retain the source attribution and licence information provided with the dataset.

## Business questions

1. **Geographic revenue concentration:** How much revenue comes from the United Kingdom compared with all international markets?
2. **Monthly and product performance:** What patterns appear in monthly revenue, and which products contribute the most revenue?

## Data preparation and validation

The verified collection counts are 541,909 raw documents, 530,103 cleaned documents and 524,877 final documents. The final collection had no negative quantities, no non-positive unit prices, no missing descriptions, no missing country values and no exact duplicate excess rows in the checks performed. There were 132,185 records without a `CustomerID`; these were retained, which limits customer-level analysis.

An extreme transaction with quantity 80,995 (invoice `581483`, product `PAPER CRAFT , LITTLE BIRDIE`) was investigated and retained as a potentially genuine bulk transaction. The final data ends on 9 December 2011, so December 2011 is incomplete.

The exact original cleaning script was not recovered during final verification. The report therefore documents observed collection outcomes and does not claim an unverified code-level cleaning sequence.

## Repository contents

```text
MongoDB-Online-Retail-Analysis/
├── README.md
├── Report/
│   ├── OnlineRetail_MongoDB_Assignment2_One_Page_Report.pdf
│   └── OnlineRetail_MongoDB_Assignment2_One_Page_Report.docx
├── Dashboard/
│   └── MongoDB_Charts_Dashboard.pdf
├── Queries/
│   ├── online_retail_analysis.js
│   └── online_retail_assignment2_verification.js
└── Evidence/
    ├── duplicate_validation.webp
    ├── final_duplicate_check.webp
    ├── data_type_validation.webp
    └── data_type_validation_continued.webp
```

## How to run the queries

1. Import the UCI dataset into MongoDB Atlas and prepare the collections as described in the report.
2. Open `mongosh` and select the database using `use OnlineRetail`.
3. Run the JavaScript files from the `Queries/` folder.
4. Both scripts are read-only analysis/verification scripts. They do not import, delete or modify collection data.

## Tools

- MongoDB Atlas
- MongoDB Query Language (MQL)
- MongoDB Aggregation Framework
- MongoDB Charts

## Limitations

- The dataset is historical and ends on 9 December 2011.
- Missing customer identifiers restrict customer-level analysis.
- Extreme quantity and unit-price observations need contextual interpretation.
- Revenue is not profit and does not account for all business costs.
- The precise filters used in the Top 10 Products dashboard should be checked against the saved MongoDB Charts pipeline before interpreting the ranking.

## Attribution

Online Retail dataset, UCI Machine Learning Repository, created by Daqing Chen. Refer to the original UCI dataset page for the current licence and attribution requirements.
