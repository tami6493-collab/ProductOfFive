using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using ProductOfFive.Api.Services;

namespace ProductOfFive.Api.Controllers
{
    
        [ApiController]
        [Route("api/[controller]")]
        public class NumberController : ControllerBase
        {
            private readonly INumberService _numberService;

            public NumberController(INumberService numberService)
            {
                _numberService = numberService;
            }
            
            [HttpGet("check")]
            [EnableRateLimiting("TenPerMinute")] 
            public IActionResult CheckNumber([FromQuery] string input)
            {
                if (string.IsNullOrWhiteSpace(input))
                    return BadRequest("Input is required.");

                bool result = _numberService.IsMultipleOfFive(input);
                return Ok(new { input, result });
            }
        }
    
}
