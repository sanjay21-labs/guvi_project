$(document).ready(function() {
    $('#registerForm').on('submit', function(e) {
        e.preventDefault();
        
        let formData = {
            email: $('#email').val(),
            password: $('#password').val(),
            age: $('#age').val(),
            dob: $('#dob').val(),
            contact: $('#contact').val()
        };

        $.ajax({
            url: 'php/register.php',
            type: 'POST',
            data: formData,
            dataType: 'json',
            success: function(response) {
                if(response.success) {
                    $('#registerMessage').html('<span class="text-success">Registration successful! Redirecting to login...</span>');
                    setTimeout(() => {
                        window.location.href = 'login.html';
                    }, 2000);
                } else {
                    $('#registerMessage').html('<span class="text-danger">' + response.message + '</span>');
                }
            },
            error: function() {
                $('#registerMessage').html('<span class="text-danger">An error occurred during registration.</span>');
            }
        });
    });
});
