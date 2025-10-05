$(document).ready(function() {
  $('#github-form').on('submit', function(event) {      // I could also use the 'click' event on the button; but since I am  using a form, I will use the 'submit' event on the form
    event.preventDefault();
    const username = $('#github-username').val().trim();
    if (!username) {
      alert('Please enter a valid GitHub username.');
      return;
    }

    // Get user info (followers)
    $.get(`https://api.github.com/users/${username}`, function(userData) {
      const followers = userData.followers;

      // Get repos
      $.get(`https://api.github.com/users/${username}/repos`, function(repos) {
        $('#repos-body').empty();
        if (repos.length > 0) {
          repos.forEach(repo => {
            const row = `
              <tr>
                <td><a href="${repo.html_url}" target="_blank">${repo.name}</a></td>
                <td>${repo.description || 'No description'}</td>
                <td>${followers}</td>
              </tr>
            `;
            $('#repos-body').append(row);
          });
        } else {
          $('#repos-body').append('<tr><td colspan="3">No repositories found.</td></tr>');
        }
      }).fail(function() {
        alert('Error fetching repositories.');
      });
    }).fail(function() {
      alert('User not found.');
      $('#repos-body').empty();
    });
  });
});
