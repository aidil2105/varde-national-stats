export const HEADLINE_KPIS = [
  {
    id: 'mainland-gdp-growth',
    domain: 'Economy & Accounts',
    title: 'Mainland Real GDP Growth',
    value: '+1.8%',
    delta: '+0.7 pp vs 2024',
    trend: 'up',
    period: '2025 Annual',
    source: 'National Accounts · 2025',
    spark: [1.1, 2.0, 2.0, 1.5, -2.8, 5.1, 3.7, 0.7, 1.1, 1.8],
  },
  {
    id: 'cpi-inflation',
    domain: 'Prices & Inflation',
    title: 'Core Inflation (CPI-ATE)',
    value: '3.1%',
    delta: '-0.6 pp vs 2024',
    trend: 'down',
    period: '2025 Avg',
    source: 'Consumer Price Survey · 2025',
    spark: [2.7, 1.4, 1.6, 2.2, 3.0, 1.7, 3.9, 6.2, 3.7, 3.1],
  },
  {
    id: 'unemployment-rate',
    domain: 'Labour Market',
    title: 'Unemployment Rate (AKU)',
    value: '3.9%',
    delta: '+0.1 pp vs 2024',
    trend: 'neutral',
    period: 'Q4 2025',
    source: 'Labour Force Survey · 2025',
    spark: [4.8, 4.4, 4.0, 3.9, 4.6, 4.4, 3.2, 3.6, 3.8, 3.9],
  },
  {
    id: 'total-population',
    domain: 'Population & Society',
    title: 'Resident Population',
    value: '5.59M',
    delta: '+0.76% YoY',
    trend: 'up',
    period: 'Jan 2026',
    source: 'Central Population Register · 2026',
    spark: [5.21, 5.26, 5.30, 5.33, 5.37, 5.39, 5.43, 5.49, 5.55, 5.59],
  },
  {
    id: 'average-monthly-earnings',
    domain: 'Labour Market',
    title: 'Avg. Monthly Earnings',
    value: '59,370 NOK',
    delta: '+4.9% nominal',
    trend: 'up',
    period: '2025 Annual',
    source: 'Wage & Earnings Register · 2025',
    spark: [43500, 44600, 45900, 47500, 48750, 50790, 53150, 56360, 56600, 59370],
  },
  {
    id: 'renewable-electricity-share',
    domain: 'Energy & Climate',
    title: 'Renewable Power Share',
    value: '98.4%',
    delta: 'Hydropower + Wind',
    trend: 'up',
    period: '2025 Annual',
    source: 'Grid Generation Ledger · 2025',
    spark: [97.5, 97.8, 97.6, 97.9, 98.2, 98.5, 98.3, 98.1, 98.2, 98.4],
  },
];

export const OVERVIEW_CHARTS = {
  macro: {
    title: 'Mainland GDP Growth vs Core Inflation (CPI-ATE)',
    subtitle: 'Annual percentage change, 2015–2025 (Source: National Accounts & Price Survey, 2025)',
    unit: '%',
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
    series: [
      { name: 'Mainland GDP Growth (%)', color: '#146C78', values: [1.4, 1.1, 2.0, 2.0, 1.5, -2.8, 5.1, 3.7, 0.7, 1.1, 1.8] },
      { name: 'Core CPI-ATE (%)', color: '#C45A28', values: [2.7, 3.0, 1.4, 1.6, 2.2, 3.0, 1.7, 3.9, 6.2, 3.7, 3.1] },
    ],
  },
  labour: {
    title: 'Employment Rate (15–74) & AKU Unemployment Rate',
    subtitle: 'Percentage of labour-age population and active workforce, 2015–2025 (Source: Labour Force Survey, 2025)',
    unit: '%',
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
    series: [
      { name: 'Employment Rate 15–74 (%)', color: '#0D253F', values: [67.7, 67.2, 66.9, 67.5, 68.1, 67.2, 68.6, 70.1, 70.0, 69.8, 69.9] },
      { name: 'AKU Unemployment (%)', color: '#C45A28', values: [4.5, 4.8, 4.4, 4.0, 3.9, 4.6, 4.4, 3.2, 3.6, 3.8, 3.9] },
    ],
  },
  energy: {
    title: 'Renewable Power Share vs Territorial GHG Emissions',
    subtitle: 'Electricity share (%) and total emissions (Mt CO2e), 2015–2025 (Source: Grid & Climate Inventory, 2025)',
    unit: '',
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
    series: [
      { name: 'Renewable Power (%)', color: '#1B6E41', values: [97.4, 97.5, 97.8, 97.6, 97.9, 98.2, 98.5, 98.3, 98.1, 98.2, 98.4] },
      { name: 'GHG Emissions (Mt CO2e)', color: '#C45A28', values: [54.2, 53.6, 52.8, 52.5, 51.0, 49.6, 49.2, 48.9, 46.6, 45.4, 44.3] },
    ],
  },
};

export const DOMAINS = [
  { slug: 'economy', title: 'Economy & Accounts', desc: 'Mainland output, per-capita GDP, and Sovereign Fund reserves.', stat: '19.4T NOK Fund Value' },
  { slug: 'prices', title: 'Prices & Inflation', desc: 'Headline CPI, core CPI-ATE, and residential housing indices.', stat: '134.8 CPI Index (2015=100)' },
  { slug: 'labour', title: 'Labour Market', desc: 'Employment participation, AKU unemployment, and nominal wages.', stat: '69.9% Employment Rate' },
  { slug: 'population', title: 'Population & Society', desc: 'Demographic balance, fertility trends, and life expectancy.', stat: '83.2 yrs Life Expectancy' },
  { slug: 'energy', title: 'Energy & Climate', desc: 'Hydropower, wind generation, and territorial carbon reduction.', stat: '44.3 Mt CO2e Emissions' },
  { slug: 'trade', title: 'External Trade', desc: 'Current goods & services surplus and non-oil mainland exports.', stat: '718B NOK Trade Surplus' },
];

export const TOP_REGIONS_PREVIEW = [
  { code: 'oslo', name: 'Oslo', pop: '724,290', gdpPerCap: '1,185k NOK', unemployment: '4.4%' },
  { code: 'akershus-ostfold', name: 'Akershus & Østfold', pop: '1,041,500', gdpPerCap: '742k NOK', unemployment: '3.8%' },
  { code: 'vestland', name: 'Vestland', pop: '655,210', gdpPerCap: '868k NOK', unemployment: '3.4%' },
  { code: 'rogaland', name: 'Rogaland', pop: '504,490', gdpPerCap: '982k NOK', unemployment: '3.3%' },
  { code: 'trondelag', name: 'Trøndelag', pop: '486,815', gdpPerCap: '764k NOK', unemployment: '3.5%' },
];

export const LATEST_RELEASES_PREVIEW = [
  { date: '2026-02-12', status: 'Published', title: 'Quarterly National Accounts — Q4 & Full Year 2025', summary: 'Mainland economy expanded 1.8% in 2025 led by maritime engineering and public services.', href: '#/indicator/mainland-gdp-growth' },
  { date: '2026-02-10', status: 'Published', title: 'Consumer Price Index — January 2026 & 2025 Annual Review', summary: 'Underlying CPI-ATE eased to 3.1% annual average as imported goods inflation cooled.', href: '#/indicator/cpi-inflation' },
  { date: '2026-01-28', status: 'Published', title: 'Regional Population & Housing Matrix 2025/2026', summary: 'National population reached 5.59 million with highest net inflows in Oslo and Akershus.', href: '#/regions' },
  { date: '2026-03-05', status: 'Upcoming', title: 'External Trade in Goods & Services — Q1 Forecast', summary: 'Scheduled release covering mainland export volume and petroleum trade flows.', href: '#/releases' },
];

export const SEARCH_INDEX = [
  { label: 'Mainland Real GDP Growth (%)', category: 'Economy', href: '#/indicator/mainland-gdp-growth' },
  { label: 'Nominal GDP per Capita (NOK)', category: 'Economy', href: '#/indicator/gdp-per-capita' },
  { label: 'Government Pension Fund Global (NOK T)', category: 'Economy', href: '#/indicator/sovereign-fund' },
  { label: 'Core Inflation CPI-ATE (%)', category: 'Prices', href: '#/indicator/cpi-inflation' },
  { label: 'Consumer Price Index (2015=100)', category: 'Prices', href: '#/indicator/cpi-index' },
  { label: 'Residential House Price Index', category: 'Prices', href: '#/indicator/house-price-index' },
  { label: 'Unemployment Rate (AKU)', category: 'Labour', href: '#/indicator/unemployment-rate' },
  { label: 'Employment Rate (15–74)', category: 'Labour', href: '#/indicator/employment-rate' },
  { label: 'Average Monthly Earnings (NOK)', category: 'Labour', href: '#/indicator/average-monthly-earnings' },
  { label: 'Total Resident Population', category: 'Population', href: '#/indicator/total-population' },
  { label: 'Total Fertility Rate', category: 'Population', href: '#/indicator/fertility-rate' },
  { label: 'Life Expectancy at Birth', category: 'Population', href: '#/indicator/life-expectancy' },
  { label: 'Renewable Electricity Share (%)', category: 'Energy', href: '#/indicator/renewable-electricity-share' },
  { label: 'Territorial GHG Emissions (Mt CO2e)', category: 'Energy', href: '#/indicator/ghg-emissions' },
  { label: 'Goods & Services Trade Balance', category: 'Trade', href: '#/indicator/trade-balance' },
  { label: 'Mainland Exports Excl. Oil & Gas', category: 'Trade', href: '#/indicator/mainland-exports' },
  { label: 'Regional Atlas — Oslo, Rogaland, Vestland', category: 'Regions', href: '#/regions' },
  { label: 'NOK Inflation & Purchasing Power Calculator', category: 'Tools', href: '#/tools' },
];
