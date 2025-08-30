const sheetUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSyzCeuGYXLtaVjD0cNvObxYWeAHb0t7TR9ajMf8SqAwPqc13IdGc3k3TT334SfsMotfMnKXNBqvLIN/pub?gid=571968705&single=true&output=csv';

document.addEventListener('DOMContentLoaded', () => {
    fetch(sheetUrl)
        .then(response => response.text())
        .then(data => {
            const wall = document.getElementById('kindness-wall');
            // Using a simple CSV parser
            const rows = data.split(/\r?\n/).slice(1); // Split by new line and remove header

            rows.reverse(); // Show newest messages first

            rows.forEach(row => {
                if (row.trim() === '') return; // Skip empty rows

                const columns = row.match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g);
                // This regex handles cases where messages have commas

                const timestamp = columns[0];
                const message = columns[1].replace(/"/g, ''); // The kind message
                const author = columns[2] ? columns[2].replace(/"/g, '') : 'Anonymous'; // The optional name

                // Create the card element
                const card = document.createElement('div');
                card.className = 'card';

                // Create message element
                const messageEl = document.createElement('p');
                messageEl.className = 'message';
                messageEl.textContent = `“${message}”`;

                // Create author element
                const authorEl = document.createElement('p');
                authorEl.className = 'author';
                authorEl.textContent = `— ${author}`;

                // Add elements to the card
                card.appendChild(messageEl);
                card.appendChild(authorEl);

                // Add the card to the wall
                wall.appendChild(card);
            });
        })
        .catch(error => {
            console.error('Error fetching kindness messages:', error);
            const wall = document.getElementById('kindness-wall');
            wall.innerHTML = '<p>Could not load messages. Please check the link.</p>';
        });
});
