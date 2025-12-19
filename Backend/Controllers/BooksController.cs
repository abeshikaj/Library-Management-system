using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using LibraryManagementAPI.Data;
using LibraryManagementAPI.Models;
using LibraryManagementAPI.DTOs;

namespace LibraryManagementAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BooksController : ControllerBase
    {
        private readonly LibraryDbContext _context;

        public BooksController(LibraryDbContext context)
        {
            _context = context;
        }

        // GET: api/Books
        [HttpGet]
        public async Task<ActionResult<IEnumerable<BookResponseDto>>> GetBooks(
            [FromQuery] string? sortBy = null,
            [FromQuery] string? searchTerm = null)
        {
            try
            {
                var query = _context.Books.Where(b => !b.IsDeleted).AsQueryable();

                // Apply search filter
                if (!string.IsNullOrWhiteSpace(searchTerm))
                {
                    query = query.Where(b =>
                        b.Name.Contains(searchTerm) ||
                        b.Author.Contains(searchTerm) ||
                        b.Type.Contains(searchTerm));
                }

                // Apply sorting
                query = sortBy?.ToLower() switch
                {
                    "author" => query.OrderBy(b => b.Author),
                    "year" => query.OrderByDescending(b => b.PublishYear),
                    "name" => query.OrderBy(b => b.Name),
                    "type" => query.OrderBy(b => b.Type),
                    _ => query.OrderByDescending(b => b.CreatedAt)
                };

                var books = await query.ToListAsync();

                var bookDtos = books.Select(b => new BookResponseDto
                {
                    Id = b.Id,
                    Name = b.Name,
                    Type = b.Type,
                    Author = b.Author,
                    PublishYear = b.PublishYear,
                    Description = b.Description,
                    CreatedAt = b.CreatedAt,
                    UpdatedAt = b.UpdatedAt
                }).ToList();

                return Ok(bookDtos);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while retrieving books.", error = ex.Message });
            }
        }

        // GET: api/Books/5
        [HttpGet("{id}")]
        public async Task<ActionResult<BookResponseDto>> GetBook(int id)
        {
            try
            {
                var book = await _context.Books.FindAsync(id);

                if (book == null)
                {
                    return NotFound(new { message = $"Book with ID {id} not found." });
                }

                var bookDto = new BookResponseDto
                {
                    Id = book.Id,
                    Name = book.Name,
                    Type = book.Type,
                    Author = book.Author,
                    PublishYear = book.PublishYear,
                    Description = book.Description,
                    CreatedAt = book.CreatedAt,
                    UpdatedAt = book.UpdatedAt
                };

                return Ok(bookDto);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while retrieving the book.", error = ex.Message });
            }
        }

        // POST: api/Books
        [HttpPost]
        public async Task<ActionResult<BookResponseDto>> CreateBook([FromBody] BookCreateDto bookDto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var book = new Book
                {
                    Name = bookDto.Name.Trim(),
                    Type = bookDto.Type.Trim(),
                    Author = bookDto.Author.Trim(),
                    PublishYear = bookDto.PublishYear,
                    Description = bookDto.Description?.Trim(),
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                };

                _context.Books.Add(book);
                await _context.SaveChangesAsync();

                var responseDto = new BookResponseDto
                {
                    Id = book.Id,
                    Name = book.Name,
                    Type = book.Type,
                    Author = book.Author,
                    PublishYear = book.PublishYear,
                    Description = book.Description,
                    CreatedAt = book.CreatedAt,
                    UpdatedAt = book.UpdatedAt
                };

                return CreatedAtAction(nameof(GetBook), new { id = book.Id }, responseDto);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while creating the book.", error = ex.Message });
            }
        }

        // PUT: api/Books/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateBook(int id, [FromBody] BookUpdateDto bookDto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var book = await _context.Books.FindAsync(id);

                if (book == null)
                {
                    return NotFound(new { message = $"Book with ID {id} not found." });
                }

                book.Name = bookDto.Name.Trim();
                book.Type = bookDto.Type.Trim();
                book.Author = bookDto.Author.Trim();
                book.PublishYear = bookDto.PublishYear;
                book.Description = bookDto.Description?.Trim();
                book.UpdatedAt = DateTime.UtcNow;

                _context.Entry(book).State = EntityState.Modified;
                await _context.SaveChangesAsync();

                var responseDto = new BookResponseDto
                {
                    Id = book.Id,
                    Name = book.Name,
                    Type = book.Type,
                    Author = book.Author,
                    PublishYear = book.PublishYear,
                    Description = book.Description,
                    CreatedAt = book.CreatedAt,
                    UpdatedAt = book.UpdatedAt
                };

                return Ok(responseDto);
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!BookExists(id))
                {
                    return NotFound(new { message = $"Book with ID {id} not found." });
                }
                else
                {
                    throw;
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while updating the book.", error = ex.Message });
            }
        }

        // DELETE: api/Books/5 (Soft Delete)
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBook(int id)
        {
            try
            {
                var book = await _context.Books.FindAsync(id);
                if (book == null)
                {
                    return NotFound(new { message = $"Book with ID {id} not found." });
                }

                // Soft delete - mark as deleted instead of removing
                book.IsDeleted = true;
                book.DeletedAt = DateTime.UtcNow;
                
                _context.Entry(book).State = EntityState.Modified;
                await _context.SaveChangesAsync();

                return Ok(new { message = "Book moved to deleted items.", id = id });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while deleting the book.", error = ex.Message });
            }
        }

        // GET: api/Books/deleted
        [HttpGet("deleted")]
        public async Task<ActionResult<IEnumerable<BookResponseDto>>> GetDeletedBooks()
        {
            try
            {
                var books = await _context.Books
                    .Where(b => b.IsDeleted)
                    .OrderByDescending(b => b.DeletedAt)
                    .ToListAsync();

                var bookDtos = books.Select(b => new BookResponseDto
                {
                    Id = b.Id,
                    Name = b.Name,
                    Type = b.Type,
                    Author = b.Author,
                    PublishYear = b.PublishYear,
                    Description = b.Description,
                    CreatedAt = b.CreatedAt,
                    UpdatedAt = b.UpdatedAt
                }).ToList();

                return Ok(bookDtos);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while retrieving deleted books.", error = ex.Message });
            }
        }

        // POST: api/Books/restore/5
        [HttpPost("restore/{id}")]
        public async Task<IActionResult> RestoreBook(int id)
        {
            try
            {
                var book = await _context.Books.FindAsync(id);
                if (book == null)
                {
                    return NotFound(new { message = $"Book with ID {id} not found." });
                }

                if (!book.IsDeleted)
                {
                    return BadRequest(new { message = "Book is not deleted." });
                }

                book.IsDeleted = false;
                book.DeletedAt = null;
                book.UpdatedAt = DateTime.UtcNow;

                _context.Entry(book).State = EntityState.Modified;
                await _context.SaveChangesAsync();

                return Ok(new { message = "Book restored successfully.", id = id });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while restoring the book.", error = ex.Message });
            }
        }

        // DELETE: api/Books/permanent/5
        [HttpDelete("permanent/{id}")]
        public async Task<IActionResult> PermanentlyDeleteBook(int id)
        {
            try
            {
                var book = await _context.Books.FindAsync(id);
                if (book == null)
                {
                    return NotFound(new { message = $"Book with ID {id} not found." });
                }

                _context.Books.Remove(book);
                await _context.SaveChangesAsync();

                return Ok(new { message = "Book permanently deleted.", id = id });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while permanently deleting the book.", error = ex.Message });
            }
        }

        // GET: api/Books/search?searchTerm=term
        [HttpGet("search")]
        public async Task<ActionResult<IEnumerable<BookResponseDto>>> SearchBooks([FromQuery] string searchTerm)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(searchTerm))
                {
                    return await GetBooks();
                }

                var books = await _context.Books
                    .Where(b =>
                        b.Name.Contains(searchTerm) ||
                        b.Author.Contains(searchTerm) ||
                        b.Type.Contains(searchTerm) ||
                        (b.Description != null && b.Description.Contains(searchTerm)))
                    .OrderBy(b => b.Name)
                    .ToListAsync();

                var bookDtos = books.Select(b => new BookResponseDto
                {
                    Id = b.Id,
                    Name = b.Name,
                    Type = b.Type,
                    Author = b.Author,
                    PublishYear = b.PublishYear,
                    Description = b.Description,
                    CreatedAt = b.CreatedAt,
                    UpdatedAt = b.UpdatedAt
                }).ToList();

                return Ok(bookDtos);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while searching books.", error = ex.Message });
            }
        }

        // GET: api/Books/author/authorName
        [HttpGet("author/{author}")]
        public async Task<ActionResult<IEnumerable<BookResponseDto>>> GetBooksByAuthor(string author)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(author))
                {
                    return BadRequest(new { message = "Author name is required." });
                }

                var books = await _context.Books
                    .Where(b => b.Author.Contains(author))
                    .OrderBy(b => b.Name)
                    .ToListAsync();

                var bookDtos = books.Select(b => new BookResponseDto
                {
                    Id = b.Id,
                    Name = b.Name,
                    Type = b.Type,
                    Author = b.Author,
                    PublishYear = b.PublishYear,
                    Description = b.Description,
                    CreatedAt = b.CreatedAt,
                    UpdatedAt = b.UpdatedAt
                }).ToList();

                return Ok(bookDtos);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while filtering by author.", error = ex.Message });
            }
        }

        // GET: api/Books/year/2024
        [HttpGet("year/{year}")]
        public async Task<ActionResult<IEnumerable<BookResponseDto>>> GetBooksByYear(int year)
        {
            try
            {
                if (year < 1000 || year > DateTime.Now.Year)
                {
                    return BadRequest(new { message = "Invalid year." });
                }

                var books = await _context.Books
                    .Where(b => b.PublishYear == year)
                    .OrderBy(b => b.Name)
                    .ToListAsync();

                var bookDtos = books.Select(b => new BookResponseDto
                {
                    Id = b.Id,
                    Name = b.Name,
                    Type = b.Type,
                    Author = b.Author,
                    PublishYear = b.PublishYear,
                    Description = b.Description,
                    CreatedAt = b.CreatedAt,
                    UpdatedAt = b.UpdatedAt
                }).ToList();

                return Ok(bookDtos);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while filtering by year.", error = ex.Message });
            }
        }

        private bool BookExists(int id)
        {
            return _context.Books.Any(e => e.Id == id);
        }
    }
}
