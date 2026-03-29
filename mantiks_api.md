### Get Jobs Response Example (JSON)

Source: https://mantiks-api.readme.io/reference/search

This JSON object represents a successful response when retrieving job listings. It includes details about the jobs found, company information, and pagination details like the next offset.

```json
{
	"companies": [
		{
			"ae14": "ae14",
			"jobs": [
				{
					"date_creation": "2024-11-13T16:45:35.885895",
					"description": "...",
					"job_board": "linkedin",
					"job_board_id": 4075550083,
					"job_board_url": "https://www.linkedin.com/jobs/view/4075550083",
					"job_id": "e5ef694f-09cf-4dd2-b67f-eb497b80ad79",
					"job_title": "Product & Merchandising Manager",
					"last_seen": "2024-11-15T01:16:15.646267",
					"location": "Paris, Île-de-France, France",
          "salary": {
            "min": 125000,
            "max": 135000,
            "type": "YEARLY"
					},
          "job_seniority": "Mid-Senior level",
          "job_type": "Full-time",
          "sectors": ["Airlines and Aviation"],
          "indeed_easy_apply": true,
          "indeed_apply_url": "https://...",
          "linkedin_recruiter_name": "John",
          "linkedin_recruiter_title": "Doh",
          "linkedin_recruiter_link": "Manager",
          "linkedin_apply_url": "https://..."
				}
			],
			"max_company_size": 50,
			"min_company_size": 11,
			"name": "melvinandahamiltondigital",
			"social_urls": {
				"facebook": "https://www.facebook.com/Melvin.and.Hamilton",
				"linkedin": "https://www.linkedin.com/company/melvin-&-hamilton-digital/",
				"twitter": "https://twitter.com/MelvinHamilton"
			},
			"website": "http://www.melvin-hamilton.com"
		}
	],
	"credits_cost": 3,
	"credits_remaining": 4556,
	"nb_companies": 3,
  "nb_jobs": 3,
  "next_offset": "abc"
}
```

--------------------------------

### GET /companies

Source: https://mantiks-api.readme.io/reference/search

Retrieve a list of companies, with options to filter by industry, funding status, and pagination.

```APIDOC
## GET /companies

### Description
Retrieve a list of companies, with options to filter by industry, funding status, and pagination.

### Method
GET

### Endpoint
/companies

### Parameters
#### Query Parameters
- **company_industry** (array of strings) - Optional - Filter companies based on their industry.
- **company_industry_excluded** (array of strings) - Optional - Filter companies by excluding a list of industry. By default recruiting and consulting companies are excluded.
- **company_funding** (boolean) - Optional - Filter companies based on their fundings. Defaults to false.
- **limit** (integer) - Optional - Limit the volume of results in the answer. Maximum 500. Defaults to 10.
- **offset** (string) - Optional - Use to paginate results. Use "next_offset" from previous result to get the next page.

### Request Example
```json
{
  "example": ""
}
```

### Response
#### Success Response (200)
- **companies** (array) - A list of company objects.
  - **id** (string) - The unique identifier of the company.
  - **jobs** (array) - A list of job postings associated with the company.
    - **date_creation** (string) - The date and time the job was created.
    - **description** (string) - A description of the job.
    - **job_board** (string) - The job board where the listing was found.
    - **job_board_id** (string/integer) - The unique identifier of the job on the job board.
    - **job_board_url** (string) - The URL of the job listing on the job board.
    - **job_id** (string) - The unique identifier of the job within Mantiks.
    - **job_title** (string) - The title of the job.
    - **last_seen** (string) - The last time the job posting was seen.
    - **location** (string) - The location of the job.
    - **salary** (object) - Salary information for the job.
      - **min** (integer) - The minimum salary offered.
      - **max** (integer) - The maximum salary offered.
      - **type** (string) - The salary type (e.g., "YEARLY").
    - **job_seniority** (string) - The seniority level of the job.
    - **job_type** (string) - The type of employment (e.g., "Full-time").
    - **sectors** (array of strings) - The industry sectors the job belongs to.
    - **indeed_easy_apply** (boolean) - Indicates if the job can be applied for easily via Indeed.
    - **indeed_apply_url** (string) - The URL for applying to the job via Indeed.
    - **linkedin_recruiter_name** (string) - The name of the recruiter on LinkedIn.
    - **linkedin_recruiter_title** (string) - The title of the recruiter on LinkedIn.
    - **linkedin_recruiter_link** (string) - A link to the recruiter's profile on LinkedIn.
    - **linkedin_apply_url** (string) - The URL for applying to the job via LinkedIn.
  - **max_company_size** (integer) - The maximum number of employees in the company.
  - **min_company_size** (integer) - The minimum number of employees in the company.
  - **name** (string) - The name of the company.
  - **social_urls** (object) - Social media profile URLs for the company.
    - **facebook** (string) - Facebook profile URL.
    - **linkedin** (string) - LinkedIn profile URL.
    - **twitter** (string) - Twitter profile URL.
  - **website** (string) - The company's website URL.

#### Response Example
```json
{
  "companies": [
    {
      "id": "93354b80-a141-470d-8961-fcd4efbc2fbb",
      "jobs": [
        {
          "date_creation": "2024-11-13T20:28:33.074005",
          "description": "...",
          "job_board": "linkedin",
          "job_board_id": 4075138266,
          "job_board_url": "https://www.linkedin.com/jobs/view/4075138266",
          "job_id": "a1552ed8-9027-4ea2-9a39-06e7d1320639",
          "job_title": "Manager de production F/H",
          "last_seen": "2024-11-15T06:59:00.212556",
          "location": "Bourg-lès-Valence, Auvergne-Rhône-Alpes, France",
          "salary": {
            "min": 125000,
            "max": 135000,
            "type": "YEARLY"
          },
          "job_seniority": "Mid-Senior level",
          "job_type": "Full-time",
          "sectors": ["Airlines and Aviation"],
          "indeed_easy_apply": true,
          "indeed_apply_url": "https://...",
          "linkedin_recruiter_name": "John",
          "linkedin_recruiter_title": "Doh",
          "linkedin_recruiter_link": "Manager",
          "linkedin_apply_url": "https://..."
        }
      ],
      "max_company_size": 50,
      "min_company_size": 11,
      "name": "bellonandfils",
      "social_urls": {
        "facebook": "https://www.facebook.com/BellonFils",
        "linkedin": "https://www.linkedin.com/company/bellon-fils"
      },
      "website": "https://bellon.fr"
    },
    {
      "id": "4b8bbffd-54d7-4146-b188-026e1b442b73",
      "jobs": [
        {
          "date_creation": "2024-11-13T02:53:29.470915",
          "description": "...",
          "job_board": "indeed",
          "job_board_id": "75a6cf11606640dc",
          "job_board_url": "https://www.indeed.com/viewjob?vjs=3&jk=75a6cf11606640dc",
          "job_id": "51f5efb6-a6ac-4243-a765-0ecd78869ae8",
          "job_title": "Accounting Manager- D.R.",
          "last_seen": "2024-11-13T11:44:03.686091",
          "location": "Ports (37)",
          "salary": {
            "min": 125000,
            "max": 135000,
            "type": "YEARLY"
          },
          "job_seniority": "Mid-Senior level",
          "job_type": "Full-time",
          "sectors": ["Airlines and Aviation"],
          "indeed_easy_apply": true,
          "indeed_apply_url": "https://...",
          "linkedin_recruiter_name": "John",
          "linkedin_recruiter_title": "Doh",
          "linkedin_recruiter_link": "Manager",
          "linkedin_apply_url": "https://..."
        }
      ],
      "max_company_size": 5000,
      "min_company_size": 1001,
      "name": "tropicalshipping",
      "social_urls": {
        "facebook": "https://www.facebook.com/TropicalShippingOffical/",
        "linkedin": "https://www.linkedin.com/company/tropical-shipping-official/",
        "twitter": "https://twitter.com/TropicalShippin"
      },
      "website": "https://www.tropical.com"
    },
    {
      "id": "1d580f5d-0ca6-447a-a27a-d8af487c"
    }
  ]
}
```
```

--------------------------------

### GET /jobs

Source: https://mantiks-api.readme.io/reference/enrich

Retrieves a list of jobs based on specified criteria. It returns the number of jobs found, details of each job, and the remaining credits.

```APIDOC
## GET /jobs

### Description
Retrieves a list of jobs based on specified criteria. It returns the number of jobs found, details of each job, and the remaining credits.

### Method
GET

### Endpoint
/jobs

### Parameters
#### Query Parameters
- **offset** (integer) - Optional - The number of jobs to skip before starting to collect the result set.
- **credits_cost** (integer) - Optional - The number of credits to spend for the request.
- **location** (string) - Optional - The location to search for jobs.
- **description** (string) - Optional - The description to search for jobs.
- **job_title** (string) - Optional - The job title to search for jobs.

### Request Example
```json
{
  "credits_remaining": 4560,
  "jobs": [
    {
      "date_creation": "2023-06-14T00:41:30.644058",
      "last_seen": "2023-07-14T01:22:09.098543",
      "description": "...",
      "job_board": "indeed",
      "job_board_url": "https://www.indeed.com/viewjob?vjs=3&jk=9381c6dc1f1af9af",
      "job_title": "Critical Environment Program Manager",
      "location": "Paris (75)"
    },
    {
      "date_creation": "2023-05-20T13:55:20.168446",
      "description": "...",
      "job_board": "linkedin",
      "job_board_url": "https://www.linkedin.com/jobs/view/3609884725",
      "job_title": "Technical Program Manager - Datacenter Engineering - EMEA",
      "location": "Rouen, Normandy, France"
    }
  ],
  "nb_jobs": 2,
  "next_offset": null,
  "credits_remaining": 789,
  "credits_cost": 1,
  "success": true
}
```

### Response
#### Success Response (200)
- **credits_remaining** (integer) - The number of credits remaining.
- **jobs** (array) - An array of job objects.
  - **date_creation** (string) - The date the job was created.
  - **last_seen** (string) - The last time the job was seen.
  - **description** (string) - The description of the job.
  - **job_board** (string) - The job board where the job was found.
  - **job_board_url** (string) - The URL of the job posting.
  - **job_title** (string) - The title of the job.
  - **location** (string) - The location of the job.
- **nb_jobs** (integer) - The total number of jobs found.
- **next_offset** (integer) - The offset for the next page of results, or null if there are no more results.
- **credits_cost** (integer) - The cost in credits for this request.
- **success** (boolean) - Indicates if the request was successful.

#### Response Example
```json
{
  "credits_remaining": 4560,
  "jobs": [
    {
      "date_creation": "2023-06-14T00:41:30.644058",
      "last_seen": "2023-07-14T01:22:09.098543",
      "description": "...",
      "job_board": "indeed",
      "job_board_url": "https://www.indeed.com/viewjob?vjs=3&jk=9381c6dc1f1af9af",
      "job_title": "Critical Environment Program Manager",
      "location": "Paris (75)"
    },
    {
      "date_creation": "2023-05-20T13:55:20.168446",
      "description": "...",
      "job_board": "linkedin",
      "job_board_url": "https://www.linkedin.com/jobs/view/3609884725",
      "job_title": "Technical Program Manager - Datacenter Engineering - EMEA",
      "location": "Rouen, Normandy, France"
    }
  ],
  "nb_jobs": 2,
  "next_offset": null,
  "credits_remaining": 789,
  "credits_cost": 1,
  "success": true
}
```

### Error Handling
- **400**: Bad Request
- **401**: Unauthorized
- **403**: Forbidden
- **404**: Not Found
```

--------------------------------

### GET /companies/search

Source: https://mantiks-api.readme.io/reference/search

Search for companies based on job recruitment criteria and apply filters for job titles, descriptions, and company attributes.

```APIDOC
## GET /companies/search

### Description
Find companies based on their recruitment activities. Results are grouped by company, showing the top 10 matching jobs per company.

### Method
GET

### Endpoint
/companies/search

### Parameters
#### Query Parameters
- **job_title** (string) - Optional - Keywords to match in job titles (Exact match logic).
- **job_description** (string) - Optional - Keywords to match in job descriptions.
- **job_title_include_all** (boolean) - Optional - If true, uses 'AND' logic for multiple keywords in job titles.
- **job_description_include_all** (boolean) - Optional - If true, uses 'AND' logic for multiple keywords in job descriptions.
- **exclude_keywords** (string) - Optional - Keywords to exclude from search (uses 'OR' logic).
- **company_size** (string) - Optional - Filter by company size.
- **industry** (string) - Optional - Filter by industry (see Industry reference).
- **offset** (string) - Optional - Pagination cursor for results.

### Request Example
GET /companies/search?job_title=sales&company_size=large

### Response
#### Success Response (200)
- **companies** (array) - List of companies matching criteria.
- **next_offset** (string) - Cursor for the next page of results.

#### Response Example
{
  "companies": [
    {
      "company_name": "Example Corp",
      "jobs": [{"title": "Sales Manager"}]
    }
  ],
  "next_offset": "abc123xyz"
}
```

--------------------------------

### Example API Response for Companies

Source: https://mantiks-api.readme.io/reference/search

This JSON structure represents a successful response (200 OK) from the API, containing a list of companies. Each company object includes details like ID, size, social URLs, website, and a list of associated jobs with their respective details.

```json
{
	"companies": [
		{
			"id": "93354b80-a141-470d-8961-fcd4efbc2fbb",
			"jobs": [
				{
					"date_creation": "2024-11-13T20:28:33.074005",
					"description": "...",
					"job_board": "linkedin",
					"job_board_id": 4075138266,
					"job_board_url": "https://www.linkedin.com/jobs/view/4075138266",
					"job_id": "a1552ed8-9027-4ea2-9a39-06e7d1320639",
					"job_title": "Manager de production F/H",
					"last_seen": "2024-11-15T06:59:00.212556",
					"location": "Bourg-lès-Valence, Auvergne-Rhône-Alpes, France",
          "salary": {
            "min": 125000,
            "max": 135000,
            "type": "YEARLY"
					},
          "job_seniority": "Mid-Senior level",
          "job_type": "Full-time",
          "sectors": ["Airlines and Aviation"],
          "indeed_easy_apply": true,
          "indeed_apply_url": "https://...",
          "linkedin_recruiter_name": "John",
          "linkedin_recruiter_title": "Doh",
          "linkedin_recruiter_link": "Manager",
          "linkedin_apply_url": "https://..."
				}
			],
			"max_company_size": 50,
			"min_company_size": 11,
			"name": "bellonandfils",
			"social_urls": {
				"facebook": "https://www.facebook.com/BellonFils",
				"linkedin": "https://www.linkedin.com/company/bellon-fils"
			},
			"website": "https://bellon.fr"
		},
		{
			"id": "4b8bbffd-54d7-4146-b188-026e1b442b73",
			"jobs": [
				{
					"date_creation": "2024-11-13T02:53:29.470915",
					"description": "...",
					"job_board": "indeed",
					"job_board_id": "75a6cf11606640dc",
					"job_board_url": "https://www.indeed.com/viewjob?vjs=3&jk=75a6cf11606640dc",
					"job_id": "51f5efb6-a6ac-4243-a765-0ecd78869ae8",
					"job_title": "Accounting Manager- D.R.",
					"last_seen": "2024-11-13T11:44:03.686091",
					"location": "Ports (37)",
          "salary": {
            "min": 125000,
            "max": 135000,
            "type": "YEARLY"
					},
          "job_seniority": "Mid-Senior level",
          "job_type": "Full-time",
          "sectors": ["Airlines and Aviation"],
          "indeed_easy_apply": true,
          "indeed_apply_url": "https://...",
          "linkedin_recruiter_name": "John",
          "linkedin_recruiter_title": "Doh",
          "linkedin_recruiter_link": "Manager",
          "linkedin_apply_url": "https://..."
				}
			],
			"max_company_size": 5000,
			"min_company_size": 1001,
			"name": "tropicalshipping",
			"social_urls": {
				"facebook": "https://www.facebook.com/TropicalShippingOffical/",
				"linkedin": "https://www.linkedin.com/company/tropical-shipping-official/",
				"twitter": "https://twitter.com/TropicalShippin"
			},
			"website": "https://www.tropical.com"
		},
		{
			"id": "1d580f5d-0ca6-447a-a27a-d8af487c"
		}
	]
}
```

--------------------------------

### GET /company/search

Source: https://mantiks-api.readme.io/reference/search

Finds companies and their recruitments based on specific job filters and company criteria.

```APIDOC
## GET /company/search

### Description
This endpoint allows you to find companies and their recruitments based on current or post jobs filters.

### Method
GET

### Endpoint
https://api.mantiks.io/company/search

### Parameters
#### Query Parameters
- **job_age_in_days** (integer) - Required - Maximum age in days since the job has been published
- **job_location_ids** (array) - Required - One or many ids of location to filter job
- **job_title** (array) - Optional - One or many keywords to filter job title
- **job_title_include_all** (boolean) - Optional - Control the behavior of the boolean query on keyword to find inside the job_title
- **job_title_excluded** (array) - Optional - One or many keywords to exclude from job title
- **job_description** (array) - Optional - One or many keywords to filter job description
- **job_description_include_all** (boolean) - Optional - Control the behavior of the boolean query on keyword_description
- **job_description_excluded** (array) - Optional - One or many keywords to exclude from job description
- **job_board** (string) - Optional - Select jobs from a specific job board (indeed, linkedin, wttj, glassdoor)
- **nb_min_job_posted** (integer) - Optional - Filter companies based on the minimum number of jobs posted
- **nb_max_job_posted** (integer) - Optional - Filter companies based on the maximum number of jobs posted
- **min_company_size** (integer) - Optional - Filter companies based on the minimum number of employees
- **max_company_size** (integer) - Optional - Filter companies based on the maximum number of employees

### Request Example
GET https://api.mantiks.io/company/search?job_age_in_days=30&job_location_ids=123

### Response
#### Success Response (200)
- **companies** (array) - List of companies matching the criteria

#### Response Example
{
  "companies": [
    {
      "id": "comp_001",
      "name": "Example Corp"
    }
  ]
}
```

--------------------------------

### GET /company/search

Source: https://mantiks-api.readme.io/reference/getting-started-with-your-api-1

Find companies and their recruitments based on current or post jobs filters. Results are grouped by companies, showing the top 10 matching jobs for each.

```APIDOC
## GET /company/search

### Description
This endpoint allows you to find companies and their recruitments based on current or post jobs filters. The results will show the top 10 matching jobs for each company.

### Method
GET

### Endpoint
https://api.mantiks.io/company/search

### Parameters
#### Query Parameters
- **job_age_in_days** (integer) - Required - Maximum age in days since the job has been published.
- **job_location_ids** (array of integers) - Required - One or many IDs of locations to filter jobs. See location endpoint.
- **job_title** (array of strings) - Optional - One or many keywords to filter job titles.
- **job_title_include_all** (boolean) - Optional - Controls the boolean query behavior for `job_title`. `False` (default) uses OR, `True` uses AND.
- **job_title_excluded** (array of strings) - Optional - One or many keywords to exclude from job titles.
- **job_description** (array of strings) - Optional - One or many keywords to filter job descriptions.
- **job_description_include_all** (boolean) - Optional - Controls the boolean query behavior for `job_description`. `False` (default) uses OR, `True` uses AND.
- **job_description_excluded** (array of strings) - Optional - One or many keywords to exclude from job descriptions.
- **job_board** (string) - Optional - Enum: `indeed`, `linkedin`, `wttj`, `glassdoor`. Select jobs from a specific job board. Empty by default (all job boards enabled).
- **nb_min_job_posted** (integer) - Optional - Filter companies based on the minimum number of jobs posted matching the other targeting criteria.
- **nb_max_job_posted** (integer) - Optional - Filter companies based on the maximum number of jobs posted matching the other targeting criteria.
- **min_company_size** (integer) - Optional - Filter companies based on the number of employees.
- **max_company_size** (integer) - Optional - Filter companies based on the number of employees.
- **company_industry** (array of strings) - Optional - Filter companies based on their industry. Refer to Reference > Industry reference.
- **company_industry_excluded** (array of strings) - Optional - Filter companies by excluding a list of industries. Defaults to `["recruiting", "consulting"]`.
- **company_funding** (boolean) - Optional - Filter companies based on their fundings. Defaults to `false`.
- **limit** (integer) - Optional - Limit the volume of results. Maximum 500. Defaults to 10.
- **offset** (string) - Optional - Used to paginate results. Use the `next_offset` value from the previous result.

### Request Example
```json
{
  "example": "GET https://api.mantiks.io/company/search?job_location_ids=[1,2]&job_title=developer&limit=10&offset=some_offset_value"
}
```

### Response
#### Success Response (200)
- **companies** (array) - List of companies matching the criteria.
  - **company_id** (string) - The unique identifier for the company.
  - **company_name** (string) - The name of the company.
  - **jobs** (array) - List of jobs associated with the company.
    - **job_id** (string) - The unique identifier for the job.
    - **job_title** (string) - The title of the job.
    - **job_posted_date** (string) - The date the job was posted.
  - **next_offset** (string) - The offset for the next page of results.

#### Response Example
```json
{
  "companies": [
    {
      "company_id": "comp_123",
      "company_name": "Tech Solutions Inc.",
      "jobs": [
        {
          "job_id": "job_abc",
          "job_title": "Software Developer",
          "job_posted_date": "2023-10-27T10:00:00Z"
        }
      ]
    }
  ],
  "next_offset": "another_offset_value"
}
```

#### Error Response (400)
- **error** (string) - Description of the error.

#### Error Response (401)
- **error** (string) - Description of the error (e.g., authentication issue).
```

--------------------------------

### GET /jobs

Source: https://mantiks-api.readme.io/reference/enrich

Find company job postings. This endpoint allows you to get job postings for a given company.

```APIDOC
## GET /jobs

### Description
This endpoint allows you to get job postings for a given company.

### Method
GET

### Endpoint
https://api.mantiks.io/company/jobs

### Parameters
#### Query Parameters
- **linkedin_url** (string) - Optional - Company LinkedIn URL
- **website** (string) - Required - Company website URL
- **age_in_days** (integer) - Optional - Maximum age in days since the job has been published
- **keyword** (array of strings) - Optional - One or many keywords to filter job title
- **keyword_include_all** (boolean) - Optional - Control the behavior of the boolean query on keyword. False (default) = OR behavior, True = AND behavior
- **keyword_excluded** (array of strings) - Optional - One or many keywords to exclude from job title
- **keyword_description** (array of strings) - Optional - One or many keywords to filter job description
- **keyword_description_include_all** (boolean) - Optional - Control the behavior of the boolean query on keyword_description. False (default) = OR behavior, True = AND behavior
- **keyword_description_excluded** (array of strings) - Optional - One or many keywords to exclude from job description
- **location_ids** (array of integers) - Optional - One or many ids of location to filter job. See location endpoint
- **offset** (integer) - Optional - paginate parameter. Current response give next offset.

### Request Example
```json
{
  "example": "request body"
}
```

### Response
#### Success Response (200)
- **example** (object) - Description of the response body structure

#### Response Example
```json
{
  "example": "response body"
}
```
```

--------------------------------

### GET /company/search

Source: https://mantiks-api.readme.io/reference/getting-started-with-your-api-1

Retrieves a list of companies and their associated job postings based on search criteria. This endpoint allows you to find companies and the jobs they are hiring for.

```APIDOC
## GET /company/search

### Description
Retrieves a list of companies and their associated job postings. This endpoint is useful for discovering companies and the jobs they are hiring for.

### Method
GET

### Endpoint
https://api.mantiks.io/company/search

### Parameters
#### Query Parameters
- **query** (string) - Optional - The search query for companies or job titles.
- **location** (string) - Optional - The location to filter companies and jobs by.

### Request Example
```bash
curl --request GET \
     --url "https://api.mantiks.io/company/search?query=software%20engineer&location=remote" \
     --header 'accept: application/json'
```

### Response
#### Success Response (200)
- **companies** (array) - A list of company objects, each containing company details and a list of job postings.
  - **id** (string) - The unique identifier for the company.
  - **name** (string) - The name of the company.
  - **min_company_size** (integer) - The minimum number of employees in the company.
  - **max_company_size** (integer) - The maximum number of employees in the company.
  - **website** (string) - The company's website URL.
  - **social_urls** (object) - Social media links for the company.
    - **facebook** (string) - Facebook page URL.
    - **linkedin** (string) - LinkedIn page URL.
  - **jobs** (array) - A list of job postings associated with the company.
    - **job_id** (string) - The unique identifier for the job.
    - **job_title** (string) - The title of the job.
    - **description** (string) - A brief description of the job.
    - **job_board** (string) - The job board where the listing was found (e.g., 'linkedin').
    - **job_board_id** (integer) - The ID of the job on the specific job board.
    - **job_board_url** (string) - The URL of the job listing on the job board.
    - **date_creation** (string) - The date the job was created (ISO 8601 format).
    - **last_seen** (string) - The last time the job posting was seen (ISO 8601 format).
    - **location** (string) - The location of the job.
    - **salary** (object) - Salary information for the job.
      - **min** (integer) - The minimum salary offered.
      - **max** (integer) - The maximum salary offered.
      - **type** (string) - The salary type (e.g., 'YEARLY').
    - **job_seniority** (string) - The seniority level of the job (e.g., 'Mid-Senior level').
    - **job_type** (string) - The type of employment (e.g., 'Full-time').
    - **sectors** (array) - A list of industry sectors for the job.
    - **indeed_easy_apply** (boolean) - Indicates if easy apply is available on Indeed.
    - **indeed_apply_url** (string) - The URL for applying easily on Indeed.
    - **linkedin_recruiter_name** (string) - The name of the recruiter on LinkedIn.
    - **linkedin_recruiter_title** (string) - The title of the recruiter on LinkedIn.
    - **linkedin_recruiter_link** (string) - The link to the recruiter's profile on LinkedIn.
    - **linkedin_apply_url** (string) - The URL for applying via LinkedIn.

#### Response Example
```json
{
  "companies": [
    {
      "id": "93354b80-a141-470d-8961-fcd4efbc2fbb",
      "jobs": [
        {
          "date_creation": "2024-11-13T20:28:33.074005",
          "description": "...",
          "job_board": "linkedin",
          "job_board_id": 4075138266,
          "job_board_url": "https://www.linkedin.com/jobs/view/4075138266",
          "job_id": "a1552ed8-9027-4ea2-9a39-06e7d1320639",
          "job_title": "Manager de production F/H",
          "last_seen": "2024-11-15T06:59:00.212556",
          "location": "Bourg-lès-Valence, Auvergne-Rhône-Alpes, France",
          "salary": {
            "min": 125000,
            "max": 135000,
            "type": "YEARLY"
          },
          "job_seniority": "Mid-Senior level",
          "job_type": "Full-time",
          "sectors": ["Airlines and Aviation"],
          "indeed_easy_apply": true,
          "indeed_apply_url": "https://...",
          "linkedin_recruiter_name": "John",
          "linkedin_recruiter_title": "Doh",
          "linkedin_recruiter_link": "Manager",
          "linkedin_apply_url": "https://..."
        }
      ],
      "max_company_size": 50,
      "min_company_size": 11,
      "name": "bellonandfils",
      "social_urls": {
        "facebook": "https://www.facebook.com/BellonFils",
        "linkedin": "https://www.linkedin.com/company/bellon-fils"
      },
      "website": "https://bellon.fr"
    }
  ]
}
```

#### Error Response (403)
- **Error**: Indicates forbidden access, likely due to missing or invalid credentials.
```

--------------------------------

### GET /companies

Source: https://mantiks-api.readme.io/reference/search

Retrieves a list of companies with associated job postings. This endpoint allows filtering by various criteria to narrow down the search results.

```APIDOC
## GET /companies

### Description
Retrieves a list of companies with associated job postings. This endpoint allows filtering by various criteria to narrow down the search results.

### Method
GET

### Endpoint
/companies

### Parameters
#### Query Parameters
- **industry** (string) - Optional - Filter companies by industry.
- **job_board_id** (integer) - Optional - Filter companies by a specific job board ID.
- **job_location_ids** (string) - Optional - Filter companies by location IDs. Comma-separated list of IDs.
- **company_size_min** (integer) - Optional - Filter companies by minimum size.
- **company_size_max** (integer) - Optional - Filter companies by maximum size.
- **offset** (string) - Optional - For pagination, specifies the starting point for the next set of results.
- **limit** (integer) - Optional - For pagination, specifies the maximum number of results to return.

### Request Example
```
GET /companies?industry=Technology&limit=10
```

### Response
#### Success Response (200)
- **companies** (array) - An array of company objects, each containing details like name, website, social URLs, and a list of jobs.
- **credits_cost** (integer) - The cost in credits for this API call.
- **credits_remaining** (integer) - The number of credits remaining.
- **nb_companies** (integer) - The total number of companies returned.
- **nb_jobs** (integer) - The total number of jobs across the returned companies.
- **next_offset** (string) - An offset token for fetching the next page of results.

#### Response Example
```json
{
  "companies": [
    {
      "name": "melvinandahamiltondigital",
      "website": "http://www.melvin-hamilton.com",
      "social_urls": {
        "facebook": "https://www.facebook.com/Melvin.and.Hamilton",
        "linkedin": "https://www.linkedin.com/company/melvin-&-hamilton-digital/",
        "twitter": "https://twitter.com/MelvinHamilton"
      },
      "min_company_size": 11,
      "max_company_size": 50,
      "jobs": [
        {
          "job_id": "e5ef694f-09cf-4dd2-b67f-eb497b80ad79",
          "job_title": "Product & Merchandising Manager",
          "description": "...",
          "job_board": "linkedin",
          "job_board_id": 4075550083,
          "job_board_url": "https://www.linkedin.com/jobs/view/4075550083",
          "job_location": "Paris, Île-de-France, France",
          "salary": {
            "min": 125000,
            "max": 135000,
            "type": "YEARLY"
          },
          "job_seniority": "Mid-Senior level",
          "job_type": "Full-time",
          "sectors": ["Airlines and Aviation"],
          "indeed_easy_apply": true,
          "indeed_apply_url": "https://...",
          "linkedin_recruiter_name": "John",
          "linkedin_recruiter_title": "Doh",
          "linkedin_recruiter_link": "Manager",
          "linkedin_apply_url": "https://...",
          "date_creation": "2024-11-13T16:45:35.885895",
          "last_seen": "2024-11-15T01:16:15.646267"
        }
      ]
    }
  ],
  "credits_cost": 3,
  "credits_remaining": 4556,
  "nb_companies": 3,
  "nb_jobs": 3,
  "next_offset": "abc"
}
```

#### Error Responses
- **400 Bad Request**: Returned if query parameters are invalid (e.g., missing required parameters, incorrect format).
  - Example: `{"error": "invalid 'job_location_ids' param. param is required"}`
  - Example: `{"error": "invalid industry 'xxxxx' does not exist"}`
- **401 Unauthorized**: Returned if the API key is invalid or missing.
  - Example: `{"error": "Bad API Key"}`
- **403 Forbidden**: Returned if the user does not have sufficient credits.
  - Example: `{"error": "Not enough credits : xx"}`
```

--------------------------------

### Location Search Endpoint OpenAPI Definition

Source: https://mantiks-api.readme.io/reference/location-endpoint

The OpenAPI 3.1.0 definition for the Mantiks API's location search endpoint. This definition specifies the API's structure, including server URLs, security schemes, and the parameters and responses for the `/location/search` GET request. It details how to query for location IDs and the format of the returned data.

```json
{
  "openapi": "3.1.0",
  "info": {
    "title": "Mantiks API",
    "version": "1.0"
  },
  "servers": [
    {
      "url": "https://api.mantiks.io"
    }
  ],
  "components": {
    "securitySchemes": {
      "sec0": {
        "type": "apiKey",
        "in": "header",
        "x-default": "",
        "name": "x-api-key"
      }
    }
  },
  "security": [
    {
      "sec0": []
    }
  ],
  "paths": {
    "/location/search": {
      "get": {
        "summary": "Location endpoint",
        "description": "This endpoint allows you to get the location ids related to a given location.",
        "operationId": "location-endpoint",
        "parameters": [
          {
            "name": "name",
            "in": "query",
            "description": "location to search for",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "name",
            "in": "path",
            "description": "location for which you want the location id",
            "schema": {
              "type": "string"
            },
            "required": true
          }
        ],
        "responses": {
          "200": {
            "description": "200",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "{\n\t\"nb_results\": 15,\n\t\"results\": [\n\t\t{\n\t\t\t\"country\": \"France\",\n\t\t\t\"full_name\": \"Paris - Île-de-France - France\",\n\t\t\t\"id\": 2988507,\n\t\t\t\"name\": \"Paris\",\n\t\t\t\"type\": \"city\"\n\t\t},\n\t\t{\n\t\t\t\"country\": \"France\",\n\t\t\t\"full_name\": \"Paris - France\",\n\t\t\t\"id\": 2968815,\n\t\t\t\"name\": \"Paris\",\n\t\t\t\"type\": \"region\"\n\t\t},\n\t\t{\n\t\t\t\"country\": \"United States\",\n\t\t\t\"full_name\": \"Jefferson Parish - United States\",\n\t\t\t\"id\": 4328978,\n\t\t\t\"name\": \"Jefferson Parish\",\n\t\t\t\"type\": \"region\"\n\t\t}\n...\n    ]\n}"
                  }
                }
              }
            }
          },
          "400": {
            "description": "400",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "{}"
                  }
                },
                "schema": {
                  "type": "object",
                  "properties": {}
                }
              }
            }
          }
        },
        "deprecated": false
      }
    }
  },
  "x-readme": {
    "headers": [],
    "explorer-enabled": true,
    "proxy-enabled": true
  },
  "x-readme-fauxas": true,
  "_id": "673459040dbafd0073998f2e:673467c9c7fa49002a119e91"
}
```

--------------------------------

### GET /location/search

Source: https://mantiks-api.readme.io/reference/location-endpoint

Retrieves location IDs associated with a specified location name. This endpoint supports searching for locations and returns a list of matching results, including country, full name, ID, name, and type.

```APIDOC
## GET /location/search

### Description
This endpoint allows you to get the location ids related to a given location. It returns a list of location objects, each containing details like country, full name, ID, name, and type.

### Method
GET

### Endpoint
/location/search

### Parameters
#### Query Parameters
- **name** (string) - Required - The name of the location to search for.

#### Path Parameters
- **name** (string) - Required - The location for which you want the location id.

### Request Example
```json
{
  "example": "GET /location/search?name=Paris"
}
```

### Response
#### Success Response (200)
- **nb_results** (integer) - The total number of results found.
- **results** (array) - A list of location objects.
  - **country** (string) - The country of the location.
  - **full_name** (string) - The full name of the location, including region and country.
  - **id** (integer) - The unique identifier for the location.
  - **name** (string) - The name of the location.
  - **type** (string) - The type of the location (e.g., 'city', 'region').

#### Response Example
```json
{
  "example": "{\n\t\"nb_results\": 15,\n\t\"results\": [\n\t\t{\n\t\t\t\"country\": \"France\",\n\t\t\t\"full_name\": \"Paris - Île-de-France - France\",\n\t\t\t\"id\": 2988507,\n\t\t\t\"name\": \"Paris\",\n\t\t\t\"type\": \"city\"\n\t\t},\n\t\t{\n\t\t\t\"country\": \"France\",\n\t\t\t\"full_name\": \"Paris - France\",\n\t\t\t\"id\": 2968815,\n\t\t\t\"name\": \"Paris\",\n\t\t\t\"type\": \"region\"\n\t\t},\n\t\t{\n\t\t\t\"country\": \"United States\",\n\t\t\t\"full_name\": \"Jefferson Parish - United States\",\n\t\t\t\"id\": 4328978,\n\t\t\t\"name\": \"Jefferson Parish\",\n\t\t\t\"type\": \"region\"\n\t\t}\n...
    ]\n}"
}
```

#### Error Response (400)
- **Description**: Bad Request
- **Response Example**: `{}`
```

--------------------------------

### Limit and Paginate Company Results

Source: https://mantiks-api.readme.io/reference/search

These query parameters control the number of results returned and enable pagination. 'limit' sets the maximum number of results (up to 500), and 'offset' is used with 'next_offset' from a previous response to fetch subsequent pages.

```json
{
  "name": "limit",
  "in": "query",
  "description": "Limit the volume of results in the answer. Maximum 500",
  "schema": {
    "type": "integer",
    "format": "int32",
    "default": 10
  }
}
```

```json
{
  "name": "offset",
  "in": "query",
  "description": "Use to paginate results. Use \"next_offset\" from previous result to get the next page",
  "schema": {
    "type": "string"
  }
}
```

--------------------------------

### Authenticate API Requests using cURL

Source: https://mantiks-api.readme.io/reference/authentication

Demonstrates how to include the required 'x-api-key' header in a cURL request to the Mantiks API. Replace 'YOUR_API_KEY' with your actual key generated from the account profile page.

```curl
curl --request GET \
     --url https://api.mantiks.io/EX_ENDPOINT \
     --header 'accept: application/json' \
     --header 'x-api-key: YOUR_API_KEY'
```

--------------------------------

### Find People API (Coming Soon)

Source: https://mantiks-api.readme.io/reference

This endpoint will allow users to find contact information for individuals within a list of companies that match specific roles (Buyer Personas). The search is asynchronous, requiring users to generate a search ID and then poll for results.

```APIDOC
## POST /people/find

### Description
Initiates an asynchronous search for contacts within a list of companies, matching specific 'Buyer Persona' criteria. Users will receive a search ID to poll for results.

### Method
POST

### Endpoint
/people/find

### Parameters
#### Request Body
- **company_ids** (array of strings) - Required - A list of company IDs to search within.
- **buyer_persona** (object) - Required - Defines the roles or titles to search for.
  - **title** (string) - Required - The job title to match (e.g., "Sales Manager").
  - **seniority_level** (string) - Optional - The seniority level (e.g., "Senior", "Junior").

### Request Example
```json
{
  "company_ids": ["company_123", "company_456"],
  "buyer_persona": {
    "title": "Account Executive",
    "seniority_level": "Mid-Level"
  }
}
```

### Response
#### Success Response (202 Accepted)
- **search_id** (string) - An ID to use for polling the status and results of the search.

#### Response Example
```json
{
  "search_id": "search_abc789"
}
```

### Polling for Results

#### GET /people/search_results/{search_id}

### Description
Retrieves the results of an asynchronous people search using the provided search ID.

### Method
GET

### Endpoint
/people/search_results/{search_id}

### Parameters
#### Path Parameters
- **search_id** (string) - Required - The ID of the search to retrieve results for.

### Response
#### Success Response (200 OK)
- **contacts** (array) - A list of contact objects matching the search criteria.
  - **name** (string) - The name of the contact.
  - **email** (string) - The email address of the contact.
  - **title** (string) - The job title of the contact.
  - **company** (string) - The company the contact works for.

#### Response Example
```json
{
  "contacts": [
    {
      "name": "Jane Doe",
      "email": "jane.doe@example.com",
      "title": "Account Executive",
      "company": "Example Corp"
    }
  ]
}
```
```

--------------------------------

### Company Search Request (cURL)

Source: https://mantiks-api.readme.io/reference/getting-started-with-your-api-1

This snippet demonstrates how to perform a company search using the Mantiks API via a cURL request. It specifies the HTTP method, URL, and required headers for the request. The response is expected in JSON format.

```shell
curl --request GET \
     --url https://api.mantiks.io/company/search \
     --header 'accept: application/json'
```

--------------------------------

### Define OpenAPI Specification for Job Enrichment

Source: https://mantiks-api.readme.io/reference/enrich

This JSON snippet defines the OpenAPI 3.1.0 schema for the Mantiks API. It includes server configuration, API key security settings, and the structure for the /jobs endpoint.

```json
{
  "openapi": "3.1.0",
  "info": {
    "title": "Enrich Job postings",
    "version": "1.0"
  },
  "servers": [
    {
      "url": "https://api.mantiks.io/company"
    }
  ],
  "components": {
    "securitySchemes": {
      "sec0": {
        "type": "apiKey",
        "in": "header",
        "x-default": "",
        "name": "x-api-key"
      }
    }
  },
  "security": [
    {
      "sec0": []
    }
  ],
  "paths": {
    "/jobs": {
      "get": {
        "summary": "Find company job postings",
        "description": "This endpoint allows you to get job postings for a given company.",
        "operationId": "enrich",
        "parameters": [
          {
            "name": "website",
            "in": "query",
            "description": "Company website URL",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ]
      }
    }
  }
}
```

--------------------------------

### Filter Companies by Funding Status

Source: https://mantiks-api.readme.io/reference/search

A boolean parameter to filter companies based on whether they have received funding. Setting this to true will return only funded companies. The default value is false.

```json
{
  "name": "company_funding",
  "in": "query",
  "description": "Filter companies based on their fundings.",
  "schema": {
    "type": "boolean",
    "default": false
  }
}
```

--------------------------------

### Company Search Response Structure (JSON)

Source: https://mantiks-api.readme.io/reference/getting-started-with-your-api-1

This snippet illustrates the structure of a successful response (200 OK) when searching for companies via the Mantiks API. It details the 'companies' array, with each company object containing an 'id', 'jobs' array, company size information, 'name', 'social_urls', and 'website'.

```json
{
  "companies": [
    {
      "id": "93354b80-a141-470d-8961-fcd4efbc2fbb",
      "jobs": [
        {
          "date_creation": "2024-11-13T20:28:33.074005",
          "description": "...",
          "job_board": "linkedin",
          "job_board_id": 4075138266,
          "job_board_url": "https://www.linkedin.com/jobs/view/4075138266",
          "job_id": "a1552ed8-9027-4ea2-9a39-06e7d1320639",
          "job_title": "Manager de production F/H",
          "last_seen": "2024-11-15T06:59:00.212556",
          "location": "Bourg-lès-Valence, Auvergne-Rhône-Alpes, France",
          "salary": {
            "min": 125000,
            "max": 135000,
            "type": "YEARLY"
          },
          "job_seniority": "Mid-Senior level",
          "job_type": "Full-time",
          "sectors": ["Airlines and Aviation"],
          "indeed_easy_apply": true,
          "indeed_apply_url": "https://...",
          "linkedin_recruiter_name": "John",
          "linkedin_recruiter_title": "Doh",
          "linkedin_recruiter_link": "Manager",
          "linkedin_apply_url": "https://..."
        }
      ],
      "max_company_size": 50,
      "min_company_size": 11,
      "name": "bellonandfils",
      "social_urls": {
        "facebook": "https://www.facebook.com/BellonFils",
        "linkedin": "https://www.linkedin.com/company/bellon-fils"
      },
      "website": "https://bellon.fr"
    },
    {
      "id": "4b8bbffd-54d7-4146-b188-026e1b442b73",
      "jobs": [
        {
        }
      ]
    }
  ]
}
```

--------------------------------

### Filter Companies by Industry

Source: https://mantiks-api.readme.io/reference/search

This endpoint allows filtering companies based on their industry. It accepts an array of industry names to include in the results. No specific dependencies are mentioned, and the output is an array of company objects.

```json
{
  "name": "company_industry",
  "in": "query",
  "description": "Filter companies based on their industry",
  "schema": {
    "type": "array",
    "items": {
      "type": "string"
    }
  }
}
```

--------------------------------

### API Error Response: Bad Request (JSON)

Source: https://mantiks-api.readme.io/reference/search

This JSON object illustrates a 'Bad Request' error response (HTTP status code 400). It indicates issues with the request parameters, such as missing required fields or invalid values for industries.

```json
{
	"error": "invalid 'job_location_ids' param. param is required"
}
```

```json
{
	"error": "invalid industry 'xxxxx' does not exist"
}
```

--------------------------------

### Find Company Job Postings

Source: https://mantiks-api.readme.io/reference/enrich

This endpoint allows you to retrieve job postings for a given company. You can filter job postings based on keywords in the title or description, publication date, and location. Jobs are ordered by their last published date.

```APIDOC
## GET /companies/{company_id}/jobs

### Description
Retrieves a list of job postings for a specified company. Supports filtering by keywords, location, and publication date, and ordering by publication date.

### Method
GET

### Endpoint
`/companies/{company_id}/jobs`

### Parameters
#### Path Parameters
- **company_id** (string) - Required - The unique identifier of the company.

#### Query Parameters
- **keywords** (array[string]) - Optional - A list of keywords to filter job titles or descriptions. Exact match is performed.
- **locations** (array[string]) - Optional - A list of location IDs to filter jobs by. Location IDs can be obtained from the Location endpoint.
- **min_publication_date** (string) - Optional - Filters jobs published on or after this date (format: YYYY-MM-DD).
- **max_publication_date** (string) - Optional - Filters jobs published on or before this date (format: YYYY-MM-DD).

### Request Example
```json
{
  "example": "GET /companies/12345/jobs?keywords=[\"sales\", \"marketing\"]&locations=[\"loc_abc\", \"loc_xyz\"]&min_publication_date=2023-01-01"
}
```

### Response
#### Success Response (200)
- **jobs** (array[object]) - A list of job posting objects matching the criteria.
  - **job_id** (string) - The unique identifier of the job posting.
  - **title** (string) - The title of the job posting.
  - **description** (string) - The description of the job posting.
  - **company_name** (string) - The name of the company.
  - **publication_date** (string) - The date the job was published.
  - **location** (string) - The location of the job.

#### Response Example
```json
{
  "example": {
    "jobs": [
      {
        "job_id": "job_1",
        "title": "Sales Manager",
        "description": "Manage the sales team and drive revenue.",
        "company_name": "Example Corp",
        "publication_date": "2023-10-26",
        "location": "New York"
      }
    ]
  }
}
```

### Credit Consumption
- 1 credit is consumed per page of 500 jobs successfully matched.
- No credits are consumed if no jobs match the criteria or if the request fails.
```

--------------------------------

### Exclude Companies by Industry

Source: https://mantiks-api.readme.io/reference/search

This parameter enables filtering companies by excluding a specified list of industries. By default, 'recruiting' and 'consulting' companies are excluded. The input is an array of strings representing industries to exclude.

```json
{
  "name": "company_industry_excluded",
  "in": "query",
  "description": "Filtrer companies by excluding a list of industry. By default recruiting and consulting companies are excluded",
  "schema": {
    "type": "array",
    "items": {
      "type": "string"
    },
    "default": [
      "[recruiting",
      "consulting]"
    ]
  }
}
```

--------------------------------

### References API

Source: https://mantiks-api.readme.io/reference

This section provides lists of references used for filtering and targeting within the Mantiks API, such as industry categories or buyer persona types.

```APIDOC
## GET /references/{reference_type}

### Description
Retrieves lists of available reference values for various filtering and targeting options within the Mantiks API.

### Method
GET

### Endpoint
/references/{reference_type}

### Parameters
#### Path Parameters
- **reference_type** (string) - Required - The type of reference to retrieve (e.g., "industries", "buyer_personas").

### Request Example
```
GET /references/industries
```

### Response
#### Success Response (200 OK)
- **values** (array) - A list of available values for the requested reference type.

#### Response Example
```json
{
  "values": [
    "Technology",
    "Finance",
    "Healthcare",
    "Retail"
  ]
}
```
```

--------------------------------

### Companies Jobs API

Source: https://mantiks-api.readme.io/reference

This endpoint provides a list of companies based on their recruitments. You can filter by hiring criteria, time frame, and keywords in job descriptions. Additional filters on company data like industry, employee count, and funding are also available.

```APIDOC
## GET /companies/jobs

### Description
Retrieves a list of companies based on their recruitment activities. Supports filtering by hiring criteria, recency, keywords, industry, employee count, and funding.

### Method
GET

### Endpoint
/companies/jobs

### Parameters
#### Query Parameters
- **hiring_for** (string) - Optional - Keywords related to the job roles companies are hiring for (e.g., "sales").
- **hiring_in_last_days** (integer) - Optional - Number of days to look back for job postings (e.g., 30).
- **job_description_keywords** (string) - Optional - Keywords to search within job descriptions (e.g., "hubspot").
- **industry** (string) - Optional - Filter companies by industry.
- **num_employees** (string) - Optional - Filter companies by number of employees (e.g., "51-200").
- **funding** (string) - Optional - Filter companies by funding status or amount.

### Request Example
```
GET /companies/jobs?hiring_for=sales&hiring_in_last_days=30&job_description_keywords=hubspot&industry=Technology
```

### Response
#### Success Response (200)
- **companies** (array) - A list of company objects matching the criteria.
  - **company_name** (string) - The name of the company.
  - **industry** (string) - The industry the company operates in.
  - **num_employees** (integer) - The number of employees in the company.
  - **funding** (string) - Information about the company's funding.
  - **job_postings** (array) - A list of recent job postings from the company.

#### Response Example
```json
{
  "companies": [
    {
      "company_name": "Example Corp",
      "industry": "Technology",
      "num_employees": 150,
      "funding": "Series B",
      "job_postings": [
        {
          "title": "Software Engineer",
          "description": "Hiring a software engineer with HubSpot experience.",
          "posted_date": "2023-10-26"
        }
      ]
    }
  ]
}
```
```

--------------------------------

### Enrich Job Postings API

Source: https://mantiks-api.readme.io/reference

This endpoint provides detailed job data for a specific company. You can retrieve all job postings for a company or filter them based on criteria such as job title or description.

```APIDOC
## GET /companies/{company_id}/jobs/enrich

### Description
Retrieves enriched job posting data for a given company. Allows filtering by job title and job description keywords.

### Method
GET

### Endpoint
/companies/{company_id}/jobs/enrich

### Parameters
#### Path Parameters
- **company_id** (string) - Required - The unique identifier for the company.

#### Query Parameters
- **job_title** (string) - Optional - Filter job postings by job title.
- **job_description** (string) - Optional - Filter job postings by keywords in the job description.

### Request Example
```
GET /companies/company_123/jobs/enrich?job_title=Data%20Scientist
```

### Response
#### Success Response (200 OK)
- **job_postings** (array) - A list of enriched job posting objects.
  - **title** (string) - The title of the job posting.
  - **description** (string) - The full description of the job posting.
  - **posted_date** (string) - The date the job was posted.
  - **location** (string) - The location of the job.
  - **url** (string) - The URL to the original job posting.

#### Response Example
```json
{
  "job_postings": [
    {
      "title": "Senior Data Scientist",
      "description": "Seeking an experienced Data Scientist...",
      "posted_date": "2023-10-25",
      "location": "San Francisco, CA",
      "url": "http://example.com/job/12345"
    }
  ]
}
```
```

--------------------------------

### API Error Response: Unauthorized (JSON)

Source: https://mantiks-api.readme.io/reference/search

This JSON object represents an 'Unauthorized' error response (HTTP status code 401). It typically signifies an issue with the provided API key, indicating it's invalid or missing.

```json
{
	"error": "Bad API Key"
}
```

--------------------------------

### API Error Response: Forbidden (JSON)

Source: https://mantiks-api.readme.io/reference/search

This JSON object shows a 'Forbidden' error response (HTTP status code 403). This error usually occurs when the user or application lacks sufficient credits to perform the requested action.

```json
{
	"error": "Not enough credits : xx"
}
```

=== COMPLETE CONTENT === This response contains all available snippets from this library. No additional content exists. Do not make further requests.