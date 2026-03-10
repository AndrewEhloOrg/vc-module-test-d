using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Permissions = AndrewEhloOrg.TestD.Core.ModuleConstants.Security.Permissions;

namespace AndrewEhloOrg.TestD.Web.Controllers.Api;

[Authorize]
[Route("api/test-d")]
public class TestDController : Controller
{
    // GET: api/test-d
    /// <summary>
    /// Get message
    /// </summary>
    /// <remarks>Return "Hello world!" message</remarks>
    [HttpGet]
    [Route("")]
    [Authorize(Permissions.Read)]
    public ActionResult<string> Get()
    {
        return Ok(new { result = "Hello world!" });
    }
}
