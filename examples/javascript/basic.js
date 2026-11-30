/**
 * Cron Expression Parser API - Basic Usage Example
 *
 * This example demonstrates the basic usage of the Cron Expression Parser API.
 * API Documentation: https://docs.apiverve.com/ref/cronparser
 */

const API_KEY = process.env.APIVERVE_API_KEY || 'YOUR_API_KEY_HERE';
const API_URL = 'https://api.apiverve.com/v1/cronparser';

/**
 * Make a GET request to the Cron Expression Parser API
 */
async function callCronExpressionParserAPI() {
  try {
    // Query parameters
    const params &#x3D; new URLSearchParams({
            expression: &#x27;0 9 * * 1-5&#x27;,
            timezone: &#x27;America/New_York&#x27;
        });

    const response = await fetch(`${API_URL}?${params}`, {
      method: 'GET',
      headers: {
        'x-api-key': API_KEY
      }
    });

    // Check if response is successful
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // Check API response status
    if (data.status === 'ok') {
      console.log('✓ Success!');
      console.log('Response data:', data.data);
      return data.data;
    } else {
      console.error('✗ API Error:', data.error || 'Unknown error');
      return null;
    }

  } catch (error) {
    console.error('✗ Request failed:', error.message);
    return null;
  }
}

// Run the example
callCronExpressionParserAPI()
  .then(result => {
    if (result) {
      console.log('\n📊 Final Result:');
      console.log(JSON.stringify(result, null, 2));
    }
  });
