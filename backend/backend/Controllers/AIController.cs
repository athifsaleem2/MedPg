using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AiController : ControllerBase
    {
        [HttpPost]
        public IActionResult Post([FromBody] QueryRequest request)
        {
            var query = request.Query.ToLower();

            // 0. RESET: "Show me all cars" or "Reset"
            if (query.Contains("all") || query.Contains("reset") || query.Contains("everything") || query.Contains("clear"))
            {
                return Ok(new {
                    action = "all",
                    message = "I've reset the view to show our entire luxury fleet. What's next on your mind?"
                });
            }

            // 1. PRIORITY ACTION - BOOKING: "Book a test drive for X-1 in Kochi on Saturday"
            // We check this BEFORE filtering so "electric" or "suv" in a booking context works correctly.
            if (query.Contains("book") || query.Contains("test drive") || query.Contains("schedule"))
            {
                string model = query.Contains("x-1") ? "Zenith X-1" : 
                               query.Contains("pro") ? "Zenith X-Pro" : 
                               (query.Contains("volt") || query.Contains("electric")) ? "Zenith Volt" : "Zenith GT";
                
                string city = query.Contains("kochi") ? "Kochi" : 
                              query.Contains("bangalore") ? "Bangalore" : "Kochi";
                
                string date = query.Contains("saturday") ? "Next Saturday" : 
                              query.Contains("monday") ? "Next Monday" : "This Weekend";

                return Ok(new {
                    action = "book",
                    form = new { model, city, date },
                    message = $"Excellent choice. I've pre-filled the booking form for the {model} in {city} for {date}. Please confirm the details below."
                });
            }

            // 2. PRIORITY ACTION - COMPARISON: "Compare your top models"
            if (query.Contains("compare"))
            {
                return Ok(new {
                    action = "compare",
                    message = "Certainly. I've loaded the Zenith X-1 and Zenith X-Pro into the comparison matrix for you."
                });
            }

            // 3. FILTERING: "Show me SUVs under 20 lakhs"
            if (query.Contains("suv") || query.Contains("sedan") || query.Contains("electric") || query.Contains("convertible"))
            {
                string type = query.Contains("suv") ? "SUV" : 
                              query.Contains("sedan") ? "Sedan" : 
                              query.Contains("electric") ? "Electric" : "Convertible";
                
                int maxPrice = 99999999;
                if (query.Contains("20 lakhs") || query.Contains("20,00,000")) maxPrice = 2000000;
                else if (query.Contains("30 lakhs")) maxPrice = 3000000;

                return Ok(new {
                    action = "filter",
                    filters = new { type, maxPrice },
                    message = $"Searching our fleet for {type}s. Here are the results within your range."
                });
            }

            // 4. RECOMMENDATION: "Best car for a family of five?"
            if (query.Contains("family"))
            {
                return Ok(new {
                    action = "recommend",
                    message = "For a family of five, I highly recommend the Zenith X-1. It offers industry-leading safety and spacious cargo room."
                });
            }

            // 5. CURRENCY: "Show prices in dollars"
            if (query.Contains("dollar") || query.Contains("usd"))
            {
                return Ok(new {
                    action = "currency",
                    currency = "USD",
                    message = "Updated prices to USD using the current exchange rate."
                });
            }

            // 6. DEFAULT / NAVIGATION
            return Ok(new {
                action = "none",
                message = "I'm not sure about that specific request, but I can filter cars, compare models, and book test drives. What would you like to do?"
            });
        }
    }

    public class QueryRequest
    {
        public string Query { get; set; } = string.Empty;
    }
}
