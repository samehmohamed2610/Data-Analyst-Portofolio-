import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router, NavigationStart } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.css']
})
export class ProjectDetailComponent implements OnInit, OnDestroy {
  selectedImage = '';
  lightboxOpen = false;
  currentImageIndex = 0;
  private routerSub!: Subscription;

  projects = [
    {
      id: 'sales-analysis',
      title: 'Sales Analysis',
      technologies: ['Excel', 'Power Query', 'PivotTables', 'Data Modeling', 'ETL'],
      category: 'Excel',
      github: 'https://github.com/samehmohamed2610/Sales-Analysis.git',
      details: `The Sales Analysis Dashboard is a multi-page interactive Excel solution providing a comprehensive view of retail sales performance across financial metrics, products, geography, and customer segments over 4 years (2015–2018).
        🎛️ Global Filters Page
        A dedicated filter panel displaying 5 core KPIs alongside interactive slicers:
        - Total Sales ($2,297,201), Total Profit ($286,397), # Orders (9,994), Max of Sales ($22,638), and Min of Sales ($0.44).
        - Region slicer: Central, East, South, West.
        - Segment slicer: Consumer, Corporate, Home Office.
        - Year slicer: 2015, 2016, 2017, 2018.

        💰 Financial Dashboard Page
        Tracks financial performance with 6 key visuals:
        - Monthly Sales line chart shows sales fluctuations across all months — peaking in November at $352K and lowest in February at $60K.
        - Quarterly Sales donut chart segments: Q4 leading at $614K, Q3 ($446K), Q1 ($378K), and Q2 ($360K).
        - Yearly Sales bar chart shows consistent growth from $484K (2015) to $733K (2018).
        - Sales Peak Seasons combo chart overlays total sales and order count by month — November and December are the peak season.
        - Avg Shipping Time Per Month bar chart shows January and April averaging the longest at 4.2 days, March the fastest at 3.7 days.
        - Monthly Sales Growth Rate bar chart highlights the highest growth in October (127.31%) and biggest drop in January (-43.63%).

        📦 Products Dashboard Page
        Analyzes product-level profitability with 4 key visuals:
        - Sub-Category with Highest Profit Margin grouped bar chart compares Total Sales vs Profit across all sub-categories — Phones ($330K) and Chairs ($328K) lead in sales.
        - Sales by Category pie chart segments: Technology ($742K), Furniture ($836K), and Office Supplies ($719K).
        - Order Distribution by Ship Mode bar chart shows Standard Class dominating at 5,968 orders, followed by Second Class (1,945), First Class (1,538), and Same Day (543).
        - Top 10 Products by Profit bar chart — Canon ImageCLASS leads at $25,199.
        - Top 10 Products with Negative Profit bar chart — identifies loss-making products with the worst being a Cubify 3D Printer at -$8,880.

        🗺️ Geographic Dashboard Page
        Analyzes regional and city-level performance with 4 key visuals:
        - Top 10 Cities by Sales horizontal bar chart — New York City leads at $211K followed by Los Angeles ($142K) and Philadelphia ($101K).
        - Avg Profit Margin Per Region donut chart segments: East (13%), West (30%), Central (12%), and South (12%).
        - Top 10 Cities Avg Order Value by City bar chart — Atlanta leads at $895, followed by Monroe ($638) and Thomasville ($632).
        - Sales by State US map visualizes total sales of $2,297,200.86 across all states — California is the largest contributor.

        👥 Customers Dashboard Page
        Examines customer behavior across segments with 4 key visuals:
        - Avg Order Value per Segment bar chart — Home Office ($240.97) leads, followed by Corporate ($233.82) and Consumer ($223.73).
        - Sales Distribution by Segment donut chart — Consumer dominates at 50.56%, Corporate at 30.74%, and Home Office at 18.70%.
        - Distinct Customers per Segment donut chart — Consumer (409), Corporate (236), and Home Office (148).
        - Top 10 Customers by Total Purchases — Sean Miller leads at $25K followed by Tamara Chand ($19K) and Tom Ashbrook ($15K).
        - Profit to Sales Ratio by Category grouped bar chart — Technology generates $145K profit on $836K sales, Office Supplies $122K on $719K, and Furniture only $18K on $742K.`,
              images: [
        'assets/Projects_data/sales-analysis/1.png',
        'assets/Projects_data/sales-analysis/2.png',
        'assets/Projects_data/sales-analysis/3.png',
        'assets/Projects_data/sales-analysis/4.png',
        'assets/Projects_data/sales-analysis/5.png',
      ]
    },
    {
      id: 'food-mart',
      title: 'Food Mart Retail Analysis',
      technologies: ['Power BI', 'Power Query', 'DAX', 'Data Modeling', 'Star Schema'],
      category: 'Power BI',
      github: 'https://github.com/samehmohamed2610/Data-Food-Mart-Retail.git',
      details: `The Food Mart Retail Analysis Dashboard is a multi-page interactive Power BI solution designed to provide a 360° view of retail performance across sales, customers, and products.
          📌 Overview Page
          Tracks the overall business health with 5 core KPIs: Total Sales ($1.76M), Gross Profit ($1.05M), Profit Margin (59.7%), Total Returns (17.43K), and Net Sales ($1.75M).
          - Sales & Profit by Month chart reveals seasonal trends across all 12 months, with peak sales reaching $177K in December.
          - Total Sales by Product Name bar chart ranks the top 20 brands, with Hermanos leading at $57K followed by Tell Tale and Ebony.
          - Total Sales by Region highlights North West as the top-performing region at $847.83K, followed by Mexico Central ($330.36K) and South West ($320.80K).
          - A detailed customer-level table shows individual sales amounts, quantities, gross profit, and return amounts.

          👥 Customers Page
          Focuses on customer behavior with 5 KPIs: Total Customers (10.28K), Unique Customers (8,842), Avg Spend Per Customer ($171.6), Avg Order Value ($6.54), and Customer Frequency (673).
          - Sales & Profit by Gender chart compares female ($851.73K) vs male ($872.82K) sales performance.
          - Total Sales by Member Card donut chart segments loyalty tiers: Bronze (55.91%), Normal (23.06%), Golden (12.68%), and Silver (8.36%).
          - Top Customers by Profit ranked list identifies highest-value customers led by Ida Rodriguez ($1.34K).
          - Total Return by Month line chart tracks return trends showing a spike in November–December reaching 1.72K.

          📦 Products Page
          Covers product-level performance with 5 KPIs: Total Quantity (833.5K), Avg Price ($2.12), Total Cost ($711.7K), Total Returns (8,289), and Total Products (1,560).
          - Total Return & Quantity by Month combo chart overlays return amounts against quantity sold across all months.
          - Total Quantity by Product Brand ranks 18 brands with Hermanos leading at 24.7K units.
          - Store-level Profit comparison bar chart breaks down sales and gross profit across 24 store locations, with Store 13 topping at $170.40K.
          - Product detail table lists individual product sales, quantity, gross profit, and return amounts.

          🔍 Decomposition Tree Page
          Provides interactive drill-down analysis of the full $1,764,546.44 in total sales.
          - Allows users to break down sales hierarchically by product name then by store city.
          - Displays 4 summary KPIs alongside: Profit Margin (59.7%), Avg Spend Per Customer (171.6), Total Return (17.43K), and Avg Order Value (6.54).
          - Enables root-cause analysis to identify which products and locations drive or drag overall performance.

          🎛️ Global Filters
          All pages support Month Name (dropdown) and Quarter (1–4 toggle buttons) slicers for dynamic time-based filtering across all visuals simultaneously.`,
      images: [
        'assets/Projects_data/Food_Mart_Retail_Analysis/1.jpeg',
        'assets/Projects_data/Food_Mart_Retail_Analysis/2.jpeg',
        'assets/Projects_data/Food_Mart_Retail_Analysis/3.jpeg',
        'assets/Projects_data/Food_Mart_Retail_Analysis/4.jpeg',
        'assets/Projects_data/Food_Mart_Retail_Analysis/5.jpeg',
      ]
    },
    {
      id: 'hotel-analysis',
      title: 'Sunset Haven Hotels Booking Analytics',
      technologies: ['Power BI', 'Power Query', 'DAX', 'Star Schema', 'KPI Dashboards'],
      category: 'Power BI',
      github: 'https://github.com/samehmohamed2610/Hotel-Analysis.git',
      details: `The Sunset Haven Hotels Booking Analytics Dashboard is a multi-page interactive Power BI solution providing a comprehensive view of hotel performance across finance, branches, customers, and room services.

📌 Navigation Page
A clean landing page with 4 navigation buttons linking to the 4 main dashboard pages:
- Financial and Operational Performance
- Branch Performance Analysis
- Customer Insights and Loyalty
- Services and Room Analysis

💰 Financial and Operational Performance Page
Tracks overall financial health with 4 core KPIs: Total Revenue (3.94M), Revenue YTD (374.57K), Revenue Growth YoY (23.52%), and Revenue Per Booking (1.97K).
- Total Revenue by Month line charts track monthly trends for each branch separately — Sunset Haven Airport peaked at 135K and Beachfront at 143K.
- Total Revenue by Quarter bar chart shows Q2 leading at 1.06M followed by Q1 (1.04M), Q4 (0.93M), and Q3 (0.91M).
- Branch comparison table breaks down Total Revenue, Total Bookings, Cancellation Rate, and Avg Guest Satisfaction across all 3 branches — Total bookings: 2,000 with a 14.65% cancellation rate and 5.47 avg satisfaction.
- Monthly Revenue area chart with goal tracking shows current performance at 46.20K vs goal of 61.08K.
- Cancellation Rate gauge visual displays the overall 14.65% rate.

🏨 Branch Performance Analysis Page
Compares performance across the 3 hotel branches with 4 KPIs: Total Revenue (3.94M), Avg Extras Cost (149.41), Total Bookings (2,000), and Avg Satisfaction by Branch (5.47).
- Interactive US Map plots branch locations showing Avg Satisfaction and Total Revenue by geographic location.
- Total Revenue by Hotel Branch donut chart segments: Beachfront (35.2%), Airport (33.51%), and Downtown (31.29%).
- Total Revenue by Branch bar chart confirms Beachfront leading at 1.39M, Airport at 1.32M, and Downtown at 1.23M.

👥 Customer Insights and Loyalty Page
Analyzes guest behavior with 4 KPIs: Total Revenue (3.94M), Total Bookings (2,000), Repeat Guest Count (595), and High Satisfaction Rate (31.95%).
- Guest by Month combo chart tracks Repeat Guest Count and Repeat Guest Rate monthly — peaking in September at 31.3%.
- Total Bookings by Gender and Age Group bar chart compares female vs male bookings across 5 age groups (18-25, 26-35, 36-45, 46-55, 56+).
- Revenue by City treemap highlights top revenue cities: New York (705.56K), Miami (660.71K), Orlando (657.02K), Las Vegas (655.73K), Chicago (636.90K), and Los Angeles (621.50K).

🔍 Decomposition Tree Page
Provides drill-down analysis of the full 3,937,417.96 in total revenue.
- Breaks down revenue hierarchically by Age Group then Gender then Location.
- Age Group 56+ leads at 827K, followed by 18-25 (792K), 46-55 (788K), 36-45 (767K), and 26-35 (762K).
- Female guests (405K) vs Male guests (387K) in the 18-25 segment.
- City-level breakdown shows Las Vegas (83.4K) and Orlando (81.8K) as top locations for female 18-25 guests.

🛏️ Services and Room Analysis Page
Evaluates room type performance with 4 KPIs: Total Revenue (3.94M), Repeat Guest Count (294.09), High Satisfaction Count (608), and High Satisfaction Rate (31.95%).
- Avg Satisfaction by Room Type bar chart ranks: Double (5.49), Suite (5.48), Single (5.47), and Penthouse (5.44).
- Cancellation and Loyalty Member Rate by Room Type bar chart shows Single rooms with the highest cancellation (16.36%) and Suite rooms with the highest loyalty rate (38.14%).
- Revenue Breakdown by Room Type chart compares Avg Room Rate vs Avg Extras Cost: Single (303 + 152), Suite (297 + 148), Penthouse (291 + 146), and Double (286 + 152).`,
    images: [
        'assets/Projects_data/Sunset_Haven_Hotels/1.png',
        'assets/Projects_data/Sunset_Haven_Hotels/2.png',
        'assets/Projects_data/Sunset_Haven_Hotels/3.png',
        'assets/Projects_data/Sunset_Haven_Hotels/4.png',
        'assets/Projects_data/Sunset_Haven_Hotels/5.png',
      ]
    },
   {
  id: 'IceCream_Analysis',
  title: 'Ice Cream Sales Analysis',
  technologies: ['Power BI', 'Power Query', 'DAX', 'Data Modeling', 'Bookmarks', 'Drillthrough', 'KPI Dashboards'],
  category: 'Power BI',
  github: 'https://github.com/samehmohamed2610/IceCream-Analysis.git',
  details: `The Ice Cream Sales Analysis Dashboard is a multi-page interactive Power BI solution designed to provide a 360° view of business performance across sales, branches, products, and employees.

🏠 Executive Dashboard
Tracks overall business health with 3 core KPIs: Total Sales (299K), Total Quantity Sold (9K), and Average Order Value (116.31).
- Sales by Branch chart ranks all locations, with Cairo identified as the top-performing branch.
- Sales by Product highlights Cone as the highest-selling product across all categories.
- Monthly Trend chart covers sales performance across 2023, 2024, and 2025, revealing year-over-year growth patterns.
- Payment method breakdown provides insight into customer purchasing behavior across all transactions.

🏪 Branch Operations Page
Compares branch performance across Cairo, Mansoura, Tanta, Alex, and Unknown with 5 key metrics per branch.
- Total Sales by Branch bar chart ranks locations, with Cairo leading at 101,670 in total sales and 34.00% branch contribution.
- Average Order Value and Discount Rate comparison reveals pricing and discount behavior differences across branches.
- City-level Sales Distribution map visualizes geographic concentration of revenue.
- Branch Ranking table shows quantity sold (2,953 units for Cairo) alongside sales contribution percentages.

📦 Product & Inventory Page
Focuses on product-level performance with gross sales, discount behavior, quantity sold, and category contribution.
- Cone ranks as the top product with 90,430 in total sales and 30.24% category contribution.
- Ice Cream Cup follows with 86,835 in total sales and 29.04% contribution.
- Price vs. Quantity scatter chart compares product demand against pricing to identify high-value and high-volume items.
- Discount behavior analysis highlights which products carry the highest discount rates and their impact on gross sales.

📅 Sales & Time Analysis Page
Evaluates employee performance and seasonal trends with 3 core KPIs: Total Employees (7), Average Sales Per Employee (42.72K), and Discounted Invoices Rate (46.25%).
- Employee Performance ranked list identifies top contributors, with Ahmed leading at 75,865 in total sales.
- Sales by Season chart reveals Winter as the top season at 78K, followed by Spring, Autumn, and Summer.
- Time-based trend visuals support workforce planning and seasonal inventory decisions.

🔍 Drillthrough Page
Provides deep-dive time-based analysis accessible from any main report page.
- Users can drill into sales by Year, Quarter, Month, and Day of Week for granular performance patterns.
- Key time insights include Friday as the top day of the week, October as the top month, and Winter as the top season.
- Year-over-year growth comparison is available directly within the drillthrough view.

🎛️ Global Filters & Bookmarks
Bookmarks were used to house all slicers inside a hidden filter panel, keeping the main pages clean and focused on insights. Users can reveal filters on demand without sacrificing dashboard space. All pages support dynamic filtering across visuals simultaneously.`,
  images: [
    'assets/Projects_data/IceCream_Analysis/1.png',
    'assets/Projects_data/IceCream_Analysis/2.png',
    'assets/Projects_data/IceCream_Analysis/3.png',
    'assets/Projects_data/IceCream_Analysis/4.png',
    'assets/Projects_data/IceCream_Analysis/5.png',
    'assets/Projects_data/IceCream_Analysis/6.png',
  ]
},
  {
  id: 'Customer_Churn_Analysis',
  title: 'Customer Churn Analysis',
  technologies: [
    'Power BI',
    'Power Query',
    'DAX',
    'Data Modeling',
    'KPI Dashboards'
  ],
  category: 'Power BI',
  github: 'https://github.com/samehmohamed2610/Customer-Churn-Analysis.git',
  details: `📊 TELCO CUSTOMER CHURN ANALYSIS

An end-to-end Business Intelligence project built in Power BI that analyzes why customers leave, which segments are most at risk, how much revenue is lost, and what can be done about it.

Developed by: Sameh Elaraby


📌 OVERVIEW

Churn is one of the biggest threats to any subscription business: every lost customer removes recurring revenue and reduces long-term customer value.

This report studies customer demographics, tenure, contracts, charges, payment methods, subscribed services, and support interactions to expose churn patterns and turn them into retention opportunities.

The dashboard follows a storytelling flow — starting from the size of the churn problem, moving through customer, service, and payment behavior, and ending with concrete business recommendations.


🎯 BUSINESS OBJECTIVES

1. Measure churn — quantify the overall churn rate and the monthly revenue leaking out of the business.
2. Segment risk — isolate high-risk cohorts based on tenure thresholds and demographic profiles.
3. Explain the drivers — link churn to contract commitment and payment friction.
4. Assess services — expose vulnerabilities in core and add-on services such as fiber optic, security, backup, and tech support.
5. Act on insight — convert the findings into precise, data-driven retention strategies.


📈 HEADLINE NUMBERS

•  7,043 total customers, of which 1,869 churned — a 26.54% churn rate, leaving 73.46% retained.
•  $456.12K in total monthly charges, with $139.13K lost to churn — 30.50% of monthly revenue.
•  37.57 months average tenure for retained customers, against 17.98 months for churned ones.
•  Month-to-month contracts churn at 42.71%, while two-year contracts churn at just 2.83%.


📂 DATASET

Customer-level records covering:

•  Demographics — gender, senior or young citizen, partner, dependents.
•  Tenure — months with the company.
•  Contract type — month-to-month, one year, two year.
•  Services — fiber optic, DSL, phone, multiple lines, security, backup, tech support.
•  Billing and payment — electronic check, mailed check, bank transfer, credit card, paperless billing.
•  Charges — monthly and total.
•  Support — technical and administrative tickets.
•  Churn status.


🛠️ TOOLS AND TECHNOLOGIES

Power BI  ·  DAX  ·  Power Query  ·  Data Modeling  ·  Data Visualization  ·  Business Intelligence  ·  Dashboard Storytelling


🖥️ DASHBOARD WALKTHROUGH

🏠 Landing Page
Introduces the project and provides navigation into the analytical report.

📊 Demographic Analysis
Profiles the customer base — gender, senior or young citizen status, partner status, and dependents — against churn behavior.
•  Churn is almost identical across genders: 26.92% for female and 26.16% for male customers.
•  Demographics alone do not explain churn, which shifts the investigation toward contracts, services, and payment behavior.

📅 Tenure and Contracts
Evaluates how long customers stay and how contract commitment affects retention.
•  Retained customers average 37.57 months of tenure, against 17.98 months for churned customers.
•  Month-to-month: 42.71% churn across 3,875 customers — the single largest risk group.
•  One-year: 11.27% churn.  Two-year: 2.83% churn.

🎫 Tickets and Support Interactions
Analyzes administrative and technical ticket volume across segments.
•  Senior citizens churn at 41.68% with 586 admin tickets, against 23.61% for young citizens with 3,046 admin tickets.
•  Admin tickets split 2,747 for retained customers against 885 for churned ones, revealing distinct support-friction patterns per group.

💰 Charge Analysis
Breaks down total and monthly charges across demographics and retention cohorts.
•  Total charges: $13.19M from retained customers, against $2.86M from churned customers.
•  Monthly charges: $364.96K from young citizens and $91.15K from senior citizens.
•  Retained customers contribute $316.99K monthly, against $139.13K lost to churn.

💳 Payment Analysis
Examines payment methods, paperless billing, and their correlation with dropout.
•  Electronic check: 45.29% churn across 2,365 customers — by far the highest-risk method.
•  Mailed check: 19.11%.  Bank transfer: 16.71%.  Credit card: 15.24%.
•  Automated payment methods correlate with markedly lower churn.

🌐 Services Analysis
Evaluates core connectivity options alongside value-added services.
•  Internet: fiber optic churns at 41.89%, DSL at 18.96%, and no internet service at 7.40%.
•  Online security: 41.77% churn without it, against 14.61% with it.
•  Online backup: 39.93% churn without it, against 21.53% with it.
•  Tech support: 41.64% churn without it, against 15.17% with it.
•  Add-on services act as strong retention anchors — customers without them churn roughly three times more often.


💡 STRATEGIC RECOMMENDATIONS

01  Contract strategy — move customers off month-to-month plans, which churn at 42.71%, using targeted upgrade incentives and loyalty discounts.

02  Early-tenure retention — churned customers last only 17.98 months on average, so strengthen onboarding and proactive engagement in the first year of the lifecycle.

03  Revenue protection — recover the $139.13K monthly loss, 30.50% of revenue, by prioritizing high-value cohorts for tailored retention offers.

04  Service experience — watch senior citizens and repeat ticket submitters, and resolve friction points before cancellation.

05  Payment experience — migrate customers away from electronic checks, which churn at 45.29%, toward automatic bank transfer or credit card.


🚀 FUTURE IMPROVEMENTS

•  Predictive churn modeling — score individual churn probability with classification models such as Random Forest or XGBoost via Python or R.
•  Customer Lifetime Value forecasting — estimate long-term customer value with advanced DAX and regression to optimize acquisition cost.
•  Automated risk alerts — trigger Power BI and Power Automate notifications when ticket volume or billing patterns spike.
•  What-if scenario simulator — model revenue saved under different contract and discount strategies using parameters.
•  RFM and behavioral clustering — group customers by recency, frequency, and monetary value to drive automated retention campaigns.`,
  images: [
    'assets/Projects_data/Customer_Churn_Analysis/0.png',
    'assets/Projects_data/Customer_Churn_Analysis/1.png',
    'assets/Projects_data/Customer_Churn_Analysis/2.png',
    'assets/Projects_data/Customer_Churn_Analysis/3.png',
    'assets/Projects_data/Customer_Churn_Analysis/4.png',
    'assets/Projects_data/Customer_Churn_Analysis/5.png',
    'assets/Projects_data/Customer_Churn_Analysis/6.png',
    'assets/Projects_data/Customer_Churn_Analysis/7.png',
    'assets/Projects_data/Customer_Churn_Analysis/8.png',
    'assets/Projects_data/Customer_Churn_Analysis/9.png',
    'assets/Projects_data/Customer_Churn_Analysis/10.png',
    'assets/Projects_data/Customer_Churn_Analysis/11.png'
  ]
},
 {
  id: 'Weather_Analysis',
  title: 'Weather Analytics & Forecasting Dashboard',
  description: 'Built an end-to-end Power BI solution that pulls live and historical weather data from a REST API, flattens and normalizes the JSON response in Power Query, and presents forecasts and atmospheric metrics across multiple cities.',
  image: 'assets/Projects_data/Weather_Analysis/1.png',
  technologies: [
    'Power BI',
    'Power Query',
    'REST API',
    'JSON',
    'ETL',
    'Data Normalization',
    'Data Modeling'
  ],
  category: 'Power BI',
  github: 'https://github.com/samehmohamed2610/Weather-Analysis.git',
  details: `🌦️ WEATHER ANALYTICS & FORECASTING DASHBOARD

A weather analysis and forecasting project that pulls data from a Weather API and processes it entirely inside Power BI to deliver an interactive, professional dashboard.


📌 OVERVIEW

The project retrieves live and historical weather data through a REST API, then cleans, transforms, and restructures it to deliver accurate analytical insight into temperature, humidity, wind speed, and UV index across several cities — including Alexandria, Cairo (Abbasia), and Aswan.


⚙️ ETL PIPELINE AND DATA PROCESSING

The data passes through three main stages before it reaches the report.

A. Data Extraction
•  Connected the Weather API directly to Power BI to retrieve weather data in JSON format.
•  Extracted detailed fields including current temperature, upcoming daily forecasts, sunrise and sunset times, humidity, and wind speed.

B. Data Transformation and Cleaning (Power Query)
•  Missing values — verified that core fields contain no blanks that could distort the visuals.
•  Data types and formats — standardized date and time formatting so it aligns with the hourly and daily time displays.
•  Column filtering — removed unnecessary fields to reduce the data volume and speed up dashboard performance.

C. Data Normalization
•  Restructured the tables produced by the API response through JSON flattening and normalization, unnesting the raw payload into organized relational tables that simplify relationships and measure calculations.


📊 DASHBOARD FEATURES AND KEY METRICS

The dashboard uses a dark theme designed for comfortable extended viewing, and contains the following sections.

🌡️ Current Weather Card
•  Shows the current temperature for Alexandria (29.8 °C) with the weather condition (Sunny) and the time of the last update.
•  Supports quick switching between cities such as Abbasia and Aswan.

🕐 Hourly Forecast
•  Line chart tracking how temperature changes across the day, from 12 AM through 9 PM.

📅 Daily Forecast
•  Detailed table showing the daily weather condition alongside minimum and maximum temperatures.

🌍 Environmental and Atmospheric Metrics
•  Humidity: 59%.
•  Wind speed: 17.6 km/h.
•  Pressure: 29.79 inHg.
•  Visibility: 10 km.
•  UV index.
•  Precipitation: expected rainfall.

🌅 Astronomical Data
•  Sunrise at 6:26 AM and sunset at 7:29 PM.


🛠️ TOOLS AND TECHNOLOGIES

Power BI  ·  Power Query  ·  REST API Integration  ·  JSON Flattening  ·  ETL  ·  Data Normalization  ·  Data Modeling`,
  images: [
    'assets/Projects_data/Weather_Analysis/0.png',
  ]
},
 {
  id: 'Business-performance',
  title: 'Business Performance Dashboard',
  description: 'Built an interactive Power BI dashboard analyzing sales performance, customer activity, retention & churn, customer value, and business growth.',
  image:'assets/Projects_data/Business Performance/1_portfolio.png',
  technologies: [
     'Power BI',
        'Power Query',
        'DAX',
        'Data Modeling',
        'Star Schema',
        'Time Intelligence',
        'SVG'
  ],
  category: 'Power BI',
  github: 'https://github.com/samehmohamed2610/Business-Sales.git',
  details: `📊 BUSINESS PERFORMANCE DASHBOARD

An end-to-end Business Intelligence project built in Power BI to analyze overall business performance across sales, customers, orders, retention, customer value, and growth trends.

The project transforms raw business data through data cleaning, transformation, normalization, data modeling, and DAX calculations into an interactive executive dashboard designed for performance monitoring and data-driven decision-making.

Developed by: Sameh Mohamed


📌 OVERVIEW

This dashboard provides a centralized view of business performance and allows users to monitor key commercial and customer metrics from a single interactive report.

The analysis combines sales performance, customer activity, retention and churn, customer purchasing behavior, customer value, and time-based performance into one cohesive dashboard.

The report follows a structured analytical flow — starting with high-level business KPIs, moving into sales and customer trends, and ending with deeper customer value and retention analysis.

Interactive date filters allow users to explore performance across different periods and compare current results with previous periods.


🎯 BUSINESS OBJECTIVES

1. Monitor sales performance — track total sales and understand current performance across different time periods.

2. Analyze customer activity — measure active customers, previous-month customers, and customer growth.

3. Measure retention and churn — monitor customer churn and understand changes in the active customer base.

4. Evaluate customer value — analyze customer lifespan, purchase frequency, purchase value, revenue per customer, and lifetime value.

5. Compare business performance — evaluate YOY and MOM changes to identify growth and decline periods.

6. Analyze sales trends — monitor monthly sales performance and the 4-month rolling sales trend.

7. Support decision-making — transform raw business data into clear KPIs and interactive visual insights.


📈 KEY PERFORMANCE INDICATORS

The dashboard includes a comprehensive set of business and customer KPIs:

• Total Sales
• Total Orders
• Active Customers
• Previous Month Active Customers
• Customer Growth Rate
• Churn Rate
• YOY Growth
• MOM Growth
• MTD Sales
• QTD Sales
• YTD Sales
• Previous YTD (PYTD)
• 4-Month Rolling Sales
• Average Customer Lifespan (ACL)
• Average Purchase Frequency (APF)
• Average Purchase Value (APV)
• Average Revenue Per Customer (ARPC)
• Customer Lifetime Value (CLV)


📂 DATA PREPARATION

The project follows an end-to-end data preparation workflow before building the final dashboard.

• Data profiling — reviewed available fields, data types, missing values, duplicates, and business attributes.

• Data cleaning — handled missing values, standardized data types, removed unnecessary fields, and prepared the dataset for analysis.

• Data transformation — reshaped and transformed the source data using Power Query.

• Data normalization — organized business entities and transactional information into a structured analytical model.

• Data validation — checked data consistency and KPI calculations against the underlying business data.


🗄️ DATA MODELING

A structured analytical data model was developed in Power BI following a star-schema approach.

The model separates transactional information from descriptive dimensions to improve analytical flexibility, filtering, and time-based calculations.

A dedicated Date dimension was used to support:

• Monthly analysis
• MTD calculations
• QTD calculations
• YTD calculations
• Previous YTD comparisons
• YOY analysis
• MOM analysis
• Rolling-period analysis


🧮 DAX & TIME INTELLIGENCE

DAX was used to create dynamic business KPIs and advanced time-intelligence calculations.

The model includes calculations for:

• Current-period performance
• Previous-period comparisons
• Year-over-Year growth
• Month-over-Month growth
• Month-to-Date
• Quarter-to-Date
• Year-to-Date
• Previous Year-to-Date
• 4-Month Rolling Sales
• Customer growth
• Churn
• Customer lifetime value

These measures dynamically respond to the selected date and dashboard filters.


🖥️ DASHBOARD WALKTHROUGH

🏠 Executive Overview

The dashboard starts with a high-level business overview containing the main KPI cards for sales, customers, orders, and retention.

The top section provides an immediate understanding of the selected business period and highlights positive or negative growth using dynamic indicators.


💰 Sales Performance

The Sales Performance section focuses on the most important sales KPIs:

• Total Sales
• Previous YTD
• YOY Growth
• MOM Growth
• MTD Sales
• QTD Sales
• YTD Sales
• PYTD

This section makes it possible to compare current sales performance with previous periods and quickly identify changes in business momentum.


📈 Sales Trend

The Sales Trend visual analyzes monthly sales performance together with the 4-Month Rolling Sales measure.

The combination of monthly sales and rolling performance helps reduce short-term fluctuations and provides a clearer view of the underlying sales trend.


👥 Customer Activity

The Customer Activity section monitors the current customer base and its movement over time.

Key metrics include:

• Active Customers
• Previous Month Active Customers
• Customer Growth Rate
• Monthly Customer Growth

This allows users to identify changes in customer activity and monitor whether the active customer base is expanding or declining.


🛒 Orders Performance

The Orders Performance section focuses on total order volume and provides an additional perspective on business activity alongside sales performance.

The combination of sales and orders helps provide a broader understanding of transaction activity.


🔄 Retention & Churn

The Retention & Churn section monitors customer churn and customer retention.

Key metrics include:

• Churn Rate
• Customer Growth
• Customer Retention

Dynamic indicators make it easier to identify periods where customer activity is improving or declining.


💎 Customer Value

The Customer Value section evaluates the economic value and purchasing behavior of customers.

The analysis includes:

• ACL — Average Customer Lifespan
• APF — Average Purchase Frequency
• APV — Average Purchase Value
• ARPC — Average Revenue Per Customer
• CLV — Customer Lifetime Value

These KPIs provide a deeper view of customer behavior beyond simple customer counts.


🎨 DASHBOARD DESIGN

The dashboard was designed with a modern dark professional theme focused on readability and visual hierarchy.

Design elements include:

• Dark teal dashboard background
• Consistent turquoise borders and accents
• Green positive-growth indicators
• Red negative-growth indicators
• Custom SVG KPI cards
• Structured section headers
• Interactive slicers
• Consistent spacing and alignment
• Clear KPI hierarchy
• Executive-style visual layout

Custom SVG visuals were developed to create a more flexible and professional KPI-card experience while keeping the existing DAX measures unchanged.


🛠️ TOOLS AND TECHNOLOGIES

Power BI · Power Query · DAX · Data Modeling · Star Schema · Time Intelligence · Data Visualization · SVG · Business Intelligence · Dashboard Design


🔄 PROJECT WORKFLOW

Raw Data
    ↓
Data Profiling
    ↓
Data Cleaning
    ↓
Transformation
    ↓
Normalization
    ↓
Data Modeling
    ↓
Date Dimension
    ↓
DAX Measures
    ↓
KPI Development
    ↓
Dashboard Visualization
    ↓
Interactive Filters
    ↓
Final Business Dashboard


💡 BUSINESS INSIGHTS

The dashboard is designed to help stakeholders answer important business questions such as:

• How are total sales performing?
• How does current sales performance compare with previous periods?
• Is sales growth positive or negative?
• How many active customers are currently engaged?
• How is the customer base changing month over month?
• What is the current churn rate?
• How much revenue is generated per customer?
• How frequently do customers purchase?
• What is the average customer lifespan?
• What is the estimated customer lifetime value?
• What is the current monthly sales trend?
• How does the rolling sales performance compare with monthly sales?


🚀 FUTURE IMPROVEMENTS

• Predictive sales forecasting — use statistical or machine-learning models to forecast future sales.

• Customer churn prediction — build a predictive model to identify customers with a higher probability of churn.

• Customer segmentation — apply RFM analysis and clustering techniques to identify customer segments based on purchasing behavior.

• Automated alerts — integrate Power BI with Power Automate to notify stakeholders when important KPIs reach predefined thresholds.

• What-if analysis — introduce scenario parameters to simulate changes in sales, customer growth, retention, and pricing.

• Advanced customer lifetime value forecasting — extend the current CLV analysis with predictive customer behavior models.

• Drillthrough analysis — provide deeper customer, product, and transaction-level investigation from the executive dashboard.


📌 FINAL OUTCOME

The final solution provides an interactive Business Performance Dashboard that brings together sales, customer activity, orders, retention, customer value, and growth analysis in one centralized reporting environment.

The project demonstrates an end-to-end Power BI workflow — from raw data preparation and transformation to data modeling, DAX development, time intelligence, custom SVG visualization, and professional dashboard design.

The result is a scalable analytical solution designed to transform raw business data into clear, interactive, and actionable business insights.
`,
images:
  [
    'assets/Projects_data/Business Performance/1_portfolio.png',
    'assets/Projects_data/Business Performance/2_portfolio.png',
    'assets/Projects_data/Business Performance/3_portfolio.png',
  ]
},
{
  id: 'Energy-analysis',
  title: 'Energy Analytics Dashboard',
  description: 'Built an interactive Power BI dashboard analyzing water, electricity, and gas consumption and costs across cities, buildings, and years.',
  image: 'assets/Projects_data/Energy Consumptions/Energy Consumptions_1.jpg',
  technologies: [
    'Power BI',
    'Power Query',
    'DAX',
    'Data Modeling',
    'Data Visualization',
    'SVG'
  ],
  category: 'Power BI',
  github: 'https://github.com/samehmohamed2610/Energy-Analysis.git',

  details: `⚡ ENERGY ANALYTICS DASHBOARD

  An end-to-end Energy Analytics project built in Power BI to analyze water, electricity, and gas consumption and costs across cities, buildings, and years.

  The project transforms raw energy data through data cleaning, transformation, preparation, data modeling, and DAX calculations into an interactive dashboard designed for energy-performance monitoring and data-driven analysis.

  Developed by: Sameh Mohamed


  📌 OVERVIEW

  This dashboard provides a centralized view of energy consumption and costs across different energy types, allowing users to monitor overall performance from a single interactive report.

  The analysis combines water, electricity, and gas consumption with cost analysis across cities, buildings, and different years.

  The report follows a structured analytical flow — starting with an overall energy overview, followed by dedicated analysis pages for Water, Electricity, and Gas consumption.

  Interactive filters allow users to explore energy performance across different cities, buildings, and years.


  🎯 BUSINESS OBJECTIVES

  1. Monitor overall energy performance — track total energy consumption and total energy cost.

  2. Analyze water consumption — understand water usage and related costs across different locations and buildings.

  3. Analyze electricity consumption — monitor electricity usage and cost performance.

  4. Analyze gas consumption — evaluate gas usage and associated costs.

  5. Compare energy performance — analyze consumption across cities, buildings, and years.

  6. Identify consumption patterns — understand how energy usage changes across different periods and locations.

  7. Support decision-making — transform raw energy data into clear KPIs and interactive visual insights.


  📈 KEY PERFORMANCE INDICATORS

  The dashboard includes a set of energy and cost KPIs:

  • Total Consumption
  • Total Cost
  • Total Buildings
  • Water Consumption
  • Electricity Consumption
  • Gas Consumption
  • Water Cost
  • Electricity Cost
  • Gas Cost
  • Water Consumption Share
  • Electricity Consumption Share
  • Gas Consumption Share


  📂 DATA PREPARATION

  The project follows an end-to-end data preparation workflow before building the final dashboard.

  • Data profiling — reviewed available fields, data types, missing values, duplicates, and energy-related attributes.

  • Data cleaning — prepared the dataset, standardized data types, and removed unnecessary or inconsistent data.

  • Data transformation — transformed and prepared the source data using Power Query.

  • Data preparation — organized consumption, cost, building, city, and year information for analytical reporting.

  • Data validation — checked the consistency of consumption and cost values before building the dashboard.


  🗄️ DATA MODELING

  A structured analytical data model was developed in Power BI to support energy consumption and cost analysis.

  The model organizes energy-related information to allow flexible filtering and analysis across:

  • Energy Type
  • City
  • Building
  • Year
  • Consumption
  • Cost

  The data model supports interactive analysis and dynamic KPI calculations throughout the dashboard.


  🧮 DAX & ANALYTICAL MEASURES

  DAX was used to create dynamic energy and cost KPIs.

  The model includes calculations for:

  • Total Energy Consumption
  • Total Energy Cost
  • Water Consumption
  • Electricity Consumption
  • Gas Consumption
  • Water Cost
  • Electricity Cost
  • Gas Cost
  • Consumption Share
  • Energy Type Comparisons
  • Dynamic Dashboard Insights

  These measures dynamically respond to the selected dashboard filters.


  🖥️ DASHBOARD WALKTHROUGH

  🏠 Executive Overview

  The dashboard starts with a high-level energy overview containing the main KPIs for total consumption, total cost, and overall energy performance.

  The Overview page provides a centralized view of the energy portfolio and allows users to understand the distribution of consumption across Water, Electricity, and Gas.


  💧 Water Consumption

  The Water Consumption section focuses on analyzing water usage and associated costs.

  The analysis allows users to explore water consumption across:

  • Cities
  • Buildings
  • Years

  This page provides a detailed view of water-performance patterns and helps identify differences in consumption across locations and periods.


  ⚡ Electricity Consumption

  The Electricity Consumption section focuses on electricity usage and cost analysis.

  Users can analyze electricity performance across:

  • Cities
  • Buildings
  • Years

  This provides a clearer understanding of electricity consumption patterns and differences between locations.


  🔥 Gas Consumption

  The Gas Consumption section provides detailed analysis of gas usage and related costs.

  The analysis covers:

  • Cities
  • Buildings
  • Years

  This allows users to compare gas consumption across different locations and time periods.


  🎨 DASHBOARD DESIGN

  The dashboard was designed with a modern dark professional theme focused on readability and visual hierarchy.

  Design elements include:

  • Dark futuristic dashboard background
  • Neon cyan and blue accents
  • Consistent KPI cards
  • Custom SVG visual elements
  • Interactive navigation
  • Energy-themed visual identity
  • Structured section headers
  • Interactive slicers
  • Consistent spacing and alignment
  • Clear KPI hierarchy
  • Professional dashboard layout

  Custom SVG visuals were developed to create a more flexible and professional KPI-card experience and to maintain a consistent visual identity across the dashboard.


  🛠️ TOOLS AND TECHNOLOGIES

  Power BI · Power Query · DAX · Data Modeling · Data Visualization · SVG · Business Intelligence · Dashboard Design


  🔄 PROJECT WORKFLOW

  Raw Data
      ↓
  Data Profiling
      ↓
  Data Cleaning
      ↓
  Data Transformation
      ↓
  Data Preparation
      ↓
  Data Modeling
      ↓
  DAX Measures
      ↓
  KPI Development
      ↓
  Dashboard Visualization
      ↓
  Interactive Filters
      ↓
  Final Energy Analytics Dashboard


  💡 ENERGY INSIGHTS

  The dashboard is designed to help stakeholders answer important energy-performance questions such as:

  • What is the total energy consumption?
  • What is the total energy cost?
  • Which energy type represents the largest share of total consumption?
  • How much water is being consumed?
  • How much electricity is being consumed?
  • How much gas is being consumed?
  • Which cities have higher energy consumption?
  • Which buildings have higher consumption?
  • How does consumption change across different years?
  • What are the major differences between Water, Electricity, and Gas consumption?
  • How do energy costs vary across different locations and energy types?


  🚀 FUTURE IMPROVEMENTS

  • Energy consumption forecasting — use statistical or machine-learning models to forecast future consumption.

  • Anomaly detection — identify unusual increases or decreases in energy consumption.

  • Energy efficiency analysis — introduce additional KPIs to compare consumption efficiency between buildings.

  • Automated alerts — integrate Power BI with Power Automate to notify stakeholders when consumption exceeds predefined thresholds.

  • What-if analysis — introduce scenario parameters to simulate potential changes in energy consumption and costs.

  • Advanced benchmarking — compare buildings and cities against historical energy-performance benchmarks.

  • Sustainability metrics — introduce additional environmental and sustainability indicators.


  📌 FINAL OUTCOME

  The final solution provides an interactive Energy Analytics Dashboard that brings together Water, Electricity, and Gas consumption and cost analysis in one centralized reporting environment.

  The project demonstrates an end-to-end Power BI workflow — from raw data preparation and transformation to data modeling, DAX development, KPI development, custom SVG visualization, interactive navigation, and professional dashboard design.

  The result is a scalable analytical solution designed to transform raw energy data into clear, interactive, and actionable energy-performance insights.
  `,

images:
  [
    'assets/Projects_data/Energy Consumptions/Energy Consumptions_1.jpg',
    'assets/Projects_data/Energy Consumptions/Energy Consumptions_2.jpg',
    'assets/Projects_data/Energy Consumptions/Energy Consumptions_3.jpg',
    'assets/Projects_data/Energy Consumptions/Energy Consumptions_4.jpg',
    'assets/Projects_data/Energy Consumptions/Energy Consumptions_5.jpg'

  ]
}
  ];

  project: any = null;

  constructor(private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const id = this.route.snapshot.paramMap.get('id');
    this.project = this.projects.find(p => p.id === id) || null;
    this.currentImageIndex = 0;

    this.routerSub = this.router.events.subscribe(event => {
      if (event instanceof NavigationStart && event.navigationTrigger === 'popstate') {
        setTimeout(() => {
          const el = document.getElementById('projects');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.routerSub) this.routerSub.unsubscribe();
  }

  nextImage(): void {
    this.currentImageIndex = (this.currentImageIndex + 1) % this.project.images.length;
  }

  prevImage(): void {
    this.currentImageIndex = (this.currentImageIndex - 1 + this.project.images.length) % this.project.images.length;
  }

  goBack(): void {
    this.router.navigate(['/']).then(() => {
      setTimeout(() => {
        const el = document.getElementById('projects');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    });
  }
}
