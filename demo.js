const books = [
  ['The Hidden\nPages','ELOISE HART','#6a765f'],['Beyond\nthe Shore','JAMES WHITMORE','#668797'],['Letters from\nthe Library','CLARA WREN','#d7c6aa'],['The Quiet\nCollector','NORA HAYES','#192228'],['The Long\nAfternoon','MATTHEW ELLIS','#264833']
];
const shelf = document.getElementById('books');
books.forEach(([title, author, color]) => {
  const item = document.createElement('article');
  item.className = 'book-card';
  item.innerHTML = `<div class="cover-mini" style="background:${color};color:${color === '#d7c6aa' ? '#5b4938' : '#f7ead2'}">${title.replace('\n','<br>')}</div>${title.replace('\n',' ')}<span class="author">${author}</span>`;
  shelf.appendChild(item);
});
document.querySelector('.newsletter form').addEventListener('submit', event => {
  event.preventDefault();
  const button = event.currentTarget.querySelector('button');
  button.textContent = 'Subscribed';
  setTimeout(() => button.textContent = 'Subscribe', 1800);
});
