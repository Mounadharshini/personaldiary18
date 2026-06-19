// Handle Saving Quotes
const quoteForm = document.getElementById('quoteForm');
const quoteInput = document.getElementById('quoteInput');
const quotesList = document.getElementById('quotesList');

if (quoteForm) {
  document.addEventListener('DOMContentLoaded', loadQuotes);

  quoteForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const quote = quoteInput.value.trim();
    if (quote !== '') {
      saveQuote(quote);
      addQuoteToList(quote);
      quoteInput.value = '';
    }
  });
}

// Save quote to localStorage
function saveQuote(quote) {
  let quotes = JSON.parse(localStorage.getItem('quotes')) || [];
  quotes.push(quote);
  localStorage.setItem('quotes', JSON.stringify(quotes));
}

// Load all quotes
function loadQuotes() {
  const quotes = JSON.parse(localStorage.getItem('quotes')) || [];
  quotes.forEach(addQuoteToList);
}

// Add quote to display
function addQuoteToList(quote) {
  const li = document.createElement('li');
  li.className = 'list-group-item bg-light text-dark mb-2';
  li.textContent = quote;
  quotesList.appendChild(li);
}
