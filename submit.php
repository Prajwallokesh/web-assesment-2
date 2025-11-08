<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $_POST['name'];
    $usn = $_POST['usn'];
    $sem = $_POST['sem'];
    $number = $_POST['number'];
    $gender = $_POST['gender'];
    $address = $_POST['address'];
    $branch = $_POST['branch'];
    $domains = isset($_POST['domain']) ? $_POST['domain'] : "None";

    echo "
    <!DOCTYPE html>
    <html lang='en'>
    <head>
        <meta charset='UTF-8'>
        <meta name='viewport' content='width=device-width, initial-scale=1.0'>
        <title>Registration Details</title>
        <link rel='stylesheet' href='style.css'>
    </head>
    <body>
        <div class='container'>
            <h2>Registration Details</h2>
            <p><strong>Name:</strong> $name</p>
            <p><strong>USN:</strong> $usn</p>
            <p><strong>Semester and Year:</strong> $sem</p>
            <p><strong>Branch:</strong> $branch</p>
            
            <p><strong>Phone Number:</strong> $number</p>
            <p><strong>Gender:</strong> $gender</p>
            <p><strong>Address:</strong> $address</p>
            
            <p><strong>Interested Domains:</strong> $domains</p>
        </div>
    </body>
    </html>
    ";
}
?>
