import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  activeFilter = 'All';
  filters = ['All', 'Excel', 'Power BI', 'SQL'];

  projects = [
    {
      id: 'sales-analysis',
      title: 'Sales Analysis',
      description: 'Built an end-to-end sales analytics solution using Excel, Power Query, PivotTables, and data modeling to analyze four years of retail transaction data (2015–2018).',
      image: 'assets/Projects_data/sales-analysis/1.png',
      technologies: ['Excel', 'Power Query', 'PivotTables', 'Data Modeling', 'ETL'],
      category: 'Excel',
      github: 'https://github.com/samehmohamed2610/Sales-Analysis.git',
      details: `Built an end-to-end sales analytics solution using Excel, Power Query, PivotTables, and data modeling
                to analyze four years of retail transaction data (2015–2018). Designed ETL workflows for data cleaning
                and developed a star-schema data model connecting orders, customers, and products. Created interactive
                dashboards for geographic sales analysis, financial KPIs (revenue, profit margin, YoY growth),
                customer segmentation, and product profitability.`,
    },
    {
      id: 'food-mart',
      title: 'Food Mart Retail Analysis',
      description: 'Built an end-to-end retail analytics solution analyzing $1.76M in sales across three domains: overview, customers, and products.',
      image: 'assets/Projects_data/Food_Mart_Retail_Analysis/1.jpeg',
      technologies: ['Power BI', 'Power Query', 'DAX', 'Data Modeling', 'Star Schema'],
      category: 'Power BI',
      github: 'https://github.com/samehmohamed2610/Data-Food-Mart-Retail.git',
      details: `Built an end-to-end retail analytics solution using Power Query for data cleansing and transformation,
                Power BI for star-schema data modeling, and DAX for advanced calculations. Analyzed $1.76M in retail
                sales data across three domains: overview, customers, and products. Developed dynamic dashboards
                highlighting a 59.7% profit margin, $171.6 average customer spend, and regional performance to
                support strategic decision-making.`,
    },
    {
      id: 'hotel-analysis',
      title: 'Sunset Haven Hotels Booking Analytics',
      description: 'Built an end-to-end Power BI solution analyzing $3.94M in hotel revenue across three branches and 2,000 bookings.',
      image: 'assets/Projects_data/Sunset_Haven_Hotels/2.png',
      technologies: ['Power BI', 'Power Query', 'DAX', 'Star Schema', 'KPI Dashboards'],
      category: 'Power BI',
      github: 'https://github.com/samehmohamed2610/Hotel-Analysis.git',
      details: `Built an end-to-end Power BI solution using Power Query for data cleansing, star-schema data modeling,
                and DAX to analyze $3.94M in hotel revenue across three branches and 2,000 bookings. Developed
                optimized data models and measures to track key performance indicators, including cancellation rate,
                guest satisfaction, and repeat guest behavior. Created interactive dashboards highlighting a 14.65%
                cancellation rate, 5.47/6 guest satisfaction score, and 29.75% repeat guest rate.`,
    },
  {
  id: 'IceCream_Analysis',
  title: 'Ice Cream Sales Analysis',
  description: 'Built an interactive Power BI dashboard analyzing 299K in total sales, 9K quantity sold, branch performance, product demand, employee contribution, and time-based sales trends.',
  image: 'assets/Projects_data/IceCream_Analysis/1.png',
  technologies: ['Power BI', 'Power Query', 'DAX', 'Data Modeling','Star Schema', 'KPI Dashboards'],
  category: 'Power BI',
  github: 'https://github.com/samehmohamed2610/Ice-Cream-Sales.git',
  details: `Developed an end-to-end Power BI analytics solution for an ice cream sales dataset, covering data cleaning,
            transformation, data modeling, DAX measure creation, interactive navigation, bookmarks, and drillthrough analysis.
            The dashboard analyzes 299K in total sales, 9K quantity sold, an average order value of 116.31, branch performance,
            product-level demand, employee sales contribution, discount behavior, payment methods, and seasonal trends. Bookmarks
            were used to create a hidden filter panel, keeping slicers accessible without taking dashboard space, while drillthrough
            enables deeper analysis by year, quarter, month, and day of week.`,
},
    {
  id: 'Customer_Churn_Analysis',
  title: 'Customer Churn Analysis',
  description: 'Built an end-to-end analytics solution analyzing customer churn patterns and identifying the contract, payment, and service factors that drive customer attrition.',
  image: 'assets/Projects_data/Customer_Churn_Analysis/1.png',
  technologies: ['Power BI', 'Power Query', 'DAX', 'Data Modeling', 'Star Schema'],
  category: 'Power BI',
  github: 'https://github.com/samehmohamed2610/Customer-Churn-Analysis.git',
  details: `Built an end-to-end analytics solution using Power Query for data cleansing and transformation,
            Power BI for star-schema data modeling, and DAX for advanced calculations. Analyzed 7,043 telco
            customers across four domains: demographics, tenure and contracts, payments, and subscribed
            services. Developed dynamic dashboards highlighting a 26.54% churn rate, $139.13K in lost monthly
            revenue (30.50% of the total), and the two strongest churn drivers — month-to-month contracts at
            42.71% and electronic-check payments at 45.29% — to support strategic retention decisions.`,
},
{
  id: 'Weather_Analysis',
  title: 'Weather Analysis',
  description: 'Built an end-to-end analytics solution that retrieves live weather data from a REST API and transforms it into an interactive forecasting dashboard across multiple Egyptian cities.',
  image: 'assets/Projects_data/Weather_Analysis/0.png',
  technologies: ['Power BI', 'Power Query', 'REST API', 'JSON', 'ETL', 'Data Modeling'],
  category: 'Power BI',
  github: 'https://github.com/samehmohamed2610/Weather-Api.git',
  details: `Built an end-to-end analytics solution using a Weather API as the data source, connected directly
            to Power BI and returned as JSON. Applied Power Query for flattening, normalizing, and cleaning the
            nested API response into relational tables, handling missing values, standardizing date and time
            formats, and removing unused columns to improve performance. Developed a dark-themed interactive
            dashboard covering current conditions, hourly and daily forecasts, atmospheric metrics such as
            humidity, wind speed, pressure, visibility, and UV index, and astronomical data including sunrise
            and sunset times — with quick switching between Alexandria, Abbasia, and Aswan.`,
},
{
  id: 'Business-performance',
  title: 'Business Performance Dashboard',
  description: 'Built an interactive Power BI dashboard analyzing sales performance, customer activity, retention & churn, customer value, and business growth.',
  image: 'assets/Projects_data/Business Performance/1_portfolio.png',
  technologies: ['Power BI',
        'Power Query','DAX','Data Modeling','Star Schema','Time Intelligence','SVG'],
  category: 'Power BI',
  github: 'https://github.com/samehmohamed2610/Business-Sales.git',
  details:`Built an end-to-end Business Performance Analytics solution using Power Query for data cleaning, transformation, and normalization, followed by Power BI for data modeling and interactive visualization.
  Developed a structured star-schema data model with a dedicated Date dimension to support accurate time-based analysis and business reporting.
  Created advanced DAX measures to analyze Total Sales, Total Orders, Active Customers, Customer Growth, Churn Rate, YOY Growth, MOM Growth, MTD, QTD, YTD, PYTD, and 4-Month Rolling Sales.
  Developed customer value metrics including Average Customer Lifespan (ACL), Average Purchase Frequency (APF), Average Purchase Value (APV), Average Revenue Per Customer (ARPC), and Customer Lifetime Value (CLV).
  Designed a professional interactive dashboard covering Sales Performance, Customer Activity, Retention & Churn, Customer Value, Growth Trends, and Yearly & Monthly Comparisons.
  Implemented custom SVG-based KPI cards and a consistent dark professional UI to improve dashboard readability, visual hierarchy, and user experience.
  The final solution transforms raw business data into clear, interactive, and actionable insights that support performance monitoring and data-driven decision-making.
  `,
},
{
  id: 'Energy-analysis',
  title: 'Energy Analytics Dashboard',
  description: 'Built an interactive Power BI dashboard analyzing water, electricity, and gas consumption and costs across cities, buildings, and years.',
  image: 'assets/Projects_data/Energy Consumptions/Energy Consumptions_1.jpg',
  technologies: ['Power BI',
        'Power Query','DAX','Data Modeling','Star Schema','KPI Dashboards','SVG'],
  category: 'Power BI',
  github: 'https://github.com/samehmohamed2610/Energy-Analysis.git',
  details:`Built an end-to-end Energy Analytics solution using Power Query for data cleaning, transformation, and preparation, followed by Power BI for data modeling and interactive visualization.
  Developed a structured data model to support accurate analysis of energy consumption and costs across different cities, buildings, and years.
  Created analytical DAX measures to track Total Consumption, Total Cost, Water Consumption, Electricity Consumption, Gas Consumption, and related cost metrics.
  Designed dedicated dashboard pages for Overview, Water Consumption, Electricity Consumption, and Gas Consumption to provide detailed energy-performance analysis.
  Analyzed energy consumption and costs across multiple cities and buildings, with year-based analysis covering different periods.
  Developed interactive KPI cards, donut charts, comparison visuals, and dynamic insights to provide a clear overview of overall energy performance.
  Implemented custom SVG-based visual elements and a professional dark/neon UI with interactive navigation to improve dashboard readability, visual hierarchy, and user experience.
  The final solution transforms energy consumption data into clear, interactive, and actionable insights that support energy-performance monitoring and data-driven analysis.
  `,
}
  ];

  constructor(private router: Router) {}

  get filteredProjects() {
    if (this.activeFilter === 'All') return this.projects;
    return this.projects.filter(p => p.category === this.activeFilter);
  }

  setActiveFilter(filter: string): void {
    this.activeFilter = filter;
  }

  goToDetail(id: string): void {
    this.router.navigate(['/project', id]);
  }
}
