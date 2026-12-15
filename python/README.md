Cron Expression Parser API
============

Cron Expression Parser decodes 5-field and 6-field cron expressions into human-readable schedules. Pass any cron string to verify syntax, read plain-language timing explanations, and get the next five execution timestamps.


[![PyPI version](https://img.shields.io/pypi/v/apiverve-cronexpressionparser.svg)](https://pypi.org/project/apiverve-cronexpressionparser/)

This is a Python wrapper for the [Cron Expression Parser API](https://apiverve.com/marketplace/cronparser?utm_source=pypi&utm_medium=referral&utm_content=readme)

---

## Installation

Using `pip`:

```bash
pip install apiverve-cronexpressionparser
```

Using `pip3`:

```bash
pip3 install apiverve-cronexpressionparser
```

---

## Configuration

Before using the Cron Expression Parser API client, you have to setup your account and obtain your API Key.
You can get it by signing up at [https://apiverve.com](https://apiverve.com?utm_source=pypi&utm_medium=referral&utm_content=readme)

---

## Quick Start

Here's a simple example to get you started quickly:

```python
from apiverve_cronexpressionparser.apiClient import CronparserAPIClient

# Initialize the client with your APIVerve API key
api = CronparserAPIClient("[YOUR_API_KEY]")

query = {
    "expression": "0 9 * * 1-5",
    "timezone": "America/New_York"
}

try:
    # Make the API call
    result = api.execute(query)

    # Print the result
    print(result)
except Exception as e:
    print(f"Error: {e}")
```

---

## Usage

The Cron Expression Parser API documentation is found here: [https://docs.apiverve.com/ref/cronparser](https://docs.apiverve.com/ref/cronparser?utm_source=pypi&utm_medium=referral&utm_content=readme).
You can find parameters, example responses, and status codes documented here.

### Setup

```python
# Import the client module
from apiverve_cronexpressionparser.apiClient import CronparserAPIClient

# Initialize the client with your APIVerve API key
api = CronparserAPIClient("[YOUR_API_KEY]")
```

---

## Perform Request

Using the API client, you can perform requests to the API.

###### Define Query

```python
query = {
    "expression": "0 9 * * 1-5",
    "timezone": "America/New_York"
}
```

###### Simple Request

```python
# Make a request to the API
result = api.execute(query)

# Print the result
print(result)
```

###### Example Response

```json
{
  "status": "ok",
  "error": null,
  "data": {
    "expression": "0 9 * * 1-5",
    "isValid": true,
    "format": "5-field",
    "fields": {
      "second": {
        "expression": "0",
        "description": "At 0",
        "values": [
          0
        ]
      },
      "minute": {
        "expression": "0",
        "description": "At 0",
        "values": [
          0
        ]
      },
      "hour": {
        "expression": "9",
        "description": "At 9",
        "values": [
          9
        ]
      },
      "dayOfMonth": {
        "expression": "*",
        "description": "Every",
        "values": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26,
          27,
          28,
          29,
          30,
          31
        ]
      },
      "month": {
        "expression": "*",
        "description": "Every",
        "values": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12
        ]
      },
      "dayOfWeek": {
        "expression": "1-5",
        "description": "From 1 to 5",
        "values": [
          1,
          2,
          3,
          4,
          5
        ]
      }
    },
    "description": "At 9:00 AM on Monday through Friday",
    "frequency": {
      "type": "Daily",
      "interval": "day"
    },
    "nextRuns": [
      "2026-12-10T09:00:00.000Z",
      "2026-12-11T09:00:00.000Z",
      "2026-12-14T09:00:00.000Z",
      "2026-12-15T09:00:00.000Z",
      "2026-12-16T09:00:00.000Z"
    ],
    "timezone": "UTC",
    "nextRunsLocal": [
      "2026-12-10T09:00:00.000+00:00",
      "2026-12-11T09:00:00.000+00:00",
      "2026-12-14T09:00:00.000+00:00",
      "2026-12-15T09:00:00.000+00:00",
      "2026-12-16T09:00:00.000+00:00"
    ],
    "normalizedExpression": "0 9 * * 1-5"
  }
}
```

---

## Error Handling

The API client provides comprehensive error handling through the `CronparserAPIClientError` exception. Here are some examples:

### Basic Error Handling

```python
from apiverve_cronexpressionparser.apiClient import CronparserAPIClient, CronparserAPIClientError

api = CronparserAPIClient("[YOUR_API_KEY]")

query = {
    "expression": "0 9 * * 1-5",
    "timezone": "America/New_York"
}

try:
    result = api.execute(query)
    print("Success!")
    print(result)
except CronparserAPIClientError as e:
    print(f"API Error: {e.message}")
    if e.status_code:
        print(f"Status Code: {e.status_code}")
    if e.response:
        print(f"Response: {e.response}")
```

### Handling Specific Error Types

```python
from apiverve_cronexpressionparser.apiClient import CronparserAPIClient, CronparserAPIClientError

api = CronparserAPIClient("[YOUR_API_KEY]")

query = {
    "expression": "0 9 * * 1-5",
    "timezone": "America/New_York"
}

try:
    result = api.execute(query)

    # Check for successful response
    if result.get('status') == 'success':
        print("Request successful!")
        print(result.get('data'))
    else:
        print(f"API returned an error: {result.get('error')}")

except CronparserAPIClientError as e:
    # Handle API client errors
    if e.status_code == 401:
        print("Unauthorized: Invalid API key")
    elif e.status_code == 429:
        print("Rate limit exceeded")
    elif e.status_code >= 500:
        print("Server error - please try again later")
    else:
        print(f"API error: {e.message}")
except Exception as e:
    # Handle unexpected errors
    print(f"Unexpected error: {str(e)}")
```

### Using Context Manager (Recommended)

The client supports the context manager protocol for automatic resource cleanup:

```python
from apiverve_cronexpressionparser.apiClient import CronparserAPIClient, CronparserAPIClientError

query = {
    "expression": "0 9 * * 1-5",
    "timezone": "America/New_York"
}

# Using context manager ensures proper cleanup
with CronparserAPIClient("[YOUR_API_KEY]") as api:
    try:
        result = api.execute(query)
        print(result)
    except CronparserAPIClientError as e:
        print(f"Error: {e.message}")
# Session is automatically closed here
```

---

## Advanced Features

### Debug Mode

Enable debug logging to see detailed request and response information:

```python
from apiverve_cronexpressionparser.apiClient import CronparserAPIClient

# Enable debug mode
api = CronparserAPIClient("[YOUR_API_KEY]", debug=True)

query = {
    "expression": "0 9 * * 1-5",
    "timezone": "America/New_York"
}

# Debug information will be printed to console
result = api.execute(query)
```

### Manual Session Management

If you need to manually manage the session lifecycle:

```python
from apiverve_cronexpressionparser.apiClient import CronparserAPIClient

api = CronparserAPIClient("[YOUR_API_KEY]")

query = {
    "expression": "0 9 * * 1-5",
    "timezone": "America/New_York"
}

try:
    result = api.execute(query)
    print(result)
finally:
    # Manually close the session when done
    api.close()
```

---

## Customer Support

Need any assistance? [Get in touch with Customer Support](https://apiverve.com/contact?utm_source=pypi&utm_medium=referral&utm_content=readme).

---

## Updates
Stay up to date by following [@apiverveHQ](https://twitter.com/apiverveHQ) on Twitter.

---

## Legal

All usage of the APIVerve website, API, and services is subject to the [APIVerve Terms of Service](https://apiverve.com/terms?utm_source=pypi&utm_medium=referral&utm_content=readme) and all legal documents and agreements.

---

## License
Licensed under the MIT License (MIT)

Copyright (&copy;) 2026 APIVerve, and EvlarSoft LLC

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
