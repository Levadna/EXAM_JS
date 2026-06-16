$(function()
{
    loadProfile();

    $("#profileForm").submit(function(event)
    {
        event.preventDefault();

        saveProfile();
    });
});

function saveProfile()
{
    const name = $("#name").val().trim();
    const height = Number($("#height").val());
    const weight = Number($("#weight").val());
    const gender = $("#gender").val();

    const nameRegex = /^[A-Za-zА-Яа-яІіЇїЄє]{2,20}$/;

    if(!nameRegex.test(name))
    {
        $("#message").text( "Некоректне ім'я" );
        return;
    }

    if(height < 120 || height > 220)
    {
        $("#message").text( "Некоректний зріст");
        return;
    }

    if(weight < 30 || weight > 200)
    {
        $("#message").text("Некоректна вага");
        return;
    }

    const profile =
    {
        name, height, weight, gender
    };

    localStorage.setItem( "profile",JSON.stringify(profile));

    $("#message").text("Профіль збережено");
}

function loadProfile()
{
    const profile =
    JSON.parse(localStorage.getItem("profile"));

    if(!profile)
    {
        return;
    }

    $("#name").val(profile.name);
    $("#height").val(profile.height);
    $("#weight").val(profile.weight);
    $("#gender").val(profile.gender);
}