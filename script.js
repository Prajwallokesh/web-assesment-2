$(document).ready(function() {
    $('#registrationForm').on('submit', function(e) {
        e.preventDefault();

        const name = $('#name').val();
        const usn = $('#usn').val();
        const sem = $('#sem').val();
        const number = $('#number').val();
        const gender = $('input[name="gender"]:checked').val();
        const address = $('#address').val();
        const branch = $('#branch').val();
        const domain = $('#domain').val();

        const detailsText = `
CS Member Registration Details
---------------------------------
Name: ${name}
USN: ${usn}
Semester/Year: ${sem}
Phone Number: ${number}
Gender: ${gender}
Address: ${address}
Branch: ${branch}
Interested Domain: ${domain}
        `;

        const resultHTML = `
            <div class="container">
                <h2>CS Member Registration Details</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>USN:</strong> ${usn}</p>
                <p><strong>Semester/Year:</strong> ${sem}</p>
                <p><strong>Phone Number:</strong> ${number}</p>
                <p><strong>Gender:</strong> ${gender}</p>
                <p><strong>Address:</strong> ${address}</p>
                <p><strong>Branch:</strong> ${branch}</p>
                <p><strong>Interested Domain:</strong> ${domain}</p>
                <button id="downloadBtn">Download Details</button>
            </div>
        `;

        $('body').html(resultHTML);

        $('#downloadBtn').on('click', function() {
            const blob = new Blob([detailsText], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'registration_details.txt';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        });
    });
});
