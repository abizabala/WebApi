using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PeopleApi.Data;
using PeopleApi.Models;

namespace PeopleApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PersonController : ControllerBase
    {
        private readonly PeopleContext _context;

        public PersonController(PeopleContext context)
        {
            _context = context;
        }

        // GET all
        [HttpGet]
        public async Task<IActionResult> GetAll() =>
            Ok(await _context.Person.ToListAsync());

        // GET by ID
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var person = await _context.Person.FindAsync(id);
            if (person == null) return NotFound();
            return Ok(person);
        }

        // POST
        [HttpPost]
        public async Task<IActionResult> Add(Person person)
        {
            _context.Person.Add(person);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = person.Id }, person);
        }

        // PUT
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, Person person)
        {
            if (id != person.Id) return BadRequest();

            var existing = await _context.Person.FindAsync(id);
            if (existing == null) return NotFound();

            existing.LastName = person.LastName;
            existing.FirstName = person.FirstName;
            existing.Address = person.Address;

            await _context.SaveChangesAsync();
            return NoContent();
        }

        // DELETE
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var person = await _context.Person.FindAsync(id);
            if (person == null) return NotFound();

            _context.Person.Remove(person);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
