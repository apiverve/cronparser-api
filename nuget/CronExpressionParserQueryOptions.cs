using System;
using System.Collections.Generic;
using System.Text;
using Newtonsoft.Json;

namespace APIVerve.API.CronExpressionParser
{
    /// <summary>
    /// Query options for the Cron Expression Parser API
    /// </summary>
    public class CronExpressionParserQueryOptions
    {
        /// <summary>
        /// The cron expression to parse: 5-field, 6-field (leading seconds), a macro such as @daily, Quartz 7-field with * year, or AWS cron(...)
        /// </summary>
        [JsonProperty("expression")]
        public string Expression { get; set; }

        /// <summary>
        /// IANA timezone the schedule runs in (default UTC). nextRuns stay UTC; nextRunsLocal shows the same runs with this zone's offset
        /// </summary>
        [JsonProperty("timezone")]
        public string Timezone { get; set; }
    }
}
