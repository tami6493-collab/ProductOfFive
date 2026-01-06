namespace ProductOfFive.Api.Services
{
    public class NumberService: INumberService
    {
            public bool IsMultipleOfFive(string input)
            {
                if (string.IsNullOrWhiteSpace(input))
                    return false;

                if (!int.TryParse(input, out int number))
                    return false;

                if (number < 0 || number > 10000)
                    return false;

                return number % 5 == 0;
            
        }
    }
}
