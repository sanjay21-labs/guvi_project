$(document).ready(function() {
    if(localStorage.getItem('session_token')) {
        window.location.href = 'profile.html';
    }

    $('#loginForm').on('submit', function(e) {
        e.preventDefault();
        
        let formData = {
            email: $('#email').val(),
            password: $('#password').val()
        };

        $.ajax({
            url: 'php/login.php',
            type: 'POST',
            data: formData,
            dataType: 'json',
            success: function(response) {
                if(response.success) {
                    localStorage.setItem('session_token', response.token);
                    $('#loginMessage').html('<span class="text-success">Login successful! Redirecting...</span>');
                    setTimeout(() => {
                        window.location.href = 'profile.html';
                    }, 1000);
                } else {
                    $('#loginMessage').html('<span class="text-danger">' + response.message + '</span>');
                }
            },
            error: function() {
                $('#loginMessage').html('<span class="text-danger">An error occurred during login.</span>');
            }
        });
    });
});
