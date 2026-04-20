$(document).ready(function() {
    const token = localStorage.getItem('session_token');

    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    // Fetch profile data
    $.ajax({
        url: 'php/profile.php',
        type: 'GET',
        data: { token: token },
        dataType: 'json',
        success: function(response) {
            if(response.success) {
                $('#email').val(response.data.email);
                $('#age').val(response.data.age);
                $('#dob').val(response.data.dob);
                $('#contact').val(response.data.contact);
            } else {
                localStorage.removeItem('session_token');
                window.location.href = 'login.html';
            }
        },
        error: function() {
            $('#profileMessage').html('<span class="text-danger">Error fetching profile.</span>');
        }
    });

    // Update profile data
    $('#profileForm').on('submit', function(e) {
        e.preventDefault();
        
        let formData = {
            token: token,
            age: $('#age').val(),
            dob: $('#dob').val(),
            contact: $('#contact').val()
        };

        $.ajax({
            url: 'php/profile.php',
            type: 'POST',
            data: formData,
            dataType: 'json',
            success: function(response) {
                if(response.success) {
                    $('#profileMessage').html('<span class="text-success">Profile updated successfully!</span>');
                } else {
                    $('#profileMessage').html('<span class="text-danger">' + response.message + '</span>');
                }
            },
            error: function() {
                $('#profileMessage').html('<span class="text-danger">An error occurred while updating.</span>');
            }
        });
    });

    $('#logoutBtn').on('click', function() {
        $.ajax({
            url: 'php/logout.php',
            type: 'POST',
            data: { token: token },
            dataType: 'json',
            success: function() {
                localStorage.removeItem('session_token');
                window.location.href = 'login.html';
            },
            error: function() {
                localStorage.removeItem('session_token');
                window.location.href = 'login.html';
            }
        });
    });
});
