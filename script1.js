function showBio() {
  let name = document.getElementById("name").value;
  let dob = document.getElementById("dob").value;
  let gender = document.getElementById("gender").value;
  let nationality = document.getElementById("nationality").value;
  let father = document.getElementById("father").value;
  let mother = document.getElementById("mother").value;
  let lang = document.getElementById("lang").value;
  let hobby = document.getElementById("hobby").value;

  let usn = document.getElementById("usn").value;
  let college = document.getElementById("college").value;
  let branch = document.getElementById("branch").value;
  let sem = document.getElementById("sem").value;
  let cgpa = document.getElementById("cgpa").value;
  let p12 = document.getElementById("p12").value;
  let p10 = document.getElementById("p10").value;

  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;

  if (name.trim() === "") {
    alert("Please enter your name");
    return;
  }

  let output = document.getElementById("output");

  output.innerHTML = `
    <h2>PERSONAL DETAILS</h2>
    <p><b>Name:</b> ${name}</p>
    <p><b>Date of Birth:</b> ${dob}</p>
    <p><b>Gender:</b> ${gender}</p>
    <p><b>Nationality:</b> ${nationality}</p>
    <p><b>Father's Name:</b> ${father}</p>
    <p><b>Mother's Name:</b> ${mother}</p>
    <p><b>Languages Known:</b> ${lang}</p>
    <p><b>Hobbies:</b> ${hobby}</p>

    <h2>ACADEMIC DETAILS</h2>
    <p><b>USN:</b> ${usn}</p>
    <p><b>College:</b> ${college}</p>
    <p><b>Branch:</b> ${branch}</p>
    <p><b>Semester:</b> ${sem}</p>
    <p><b>CGPA:</b> ${cgpa}</p>
    <p><b>12th Percentage:</b> ${p12}</p>
    <p><b>10th Percentage:</b> ${p10}</p>

    <h2>ACADEMIC SUMMARY</h2>
    <p><b>B.E. (CSE):</b> Rajeev Institute Of Technology,
    VTU University - Present</p>
    <p><b>Diploma:</b> Smt L V (Govt) Polytechnic, Hassan</p>
    <p><b>SSLC:</b> Government High School Poomagame, Hassan</p>

    <h2>CONTACT INFORMATION</h2>
    <p><b>Email:</b> ${email}</p>
    <p><b>Phone:</b> ${phone}</p>

    <h2>DECLARATION</h2>
    <p>I hereby declare that the information given above
    is true to the best of my knowledge.</p>
    <p><b>Place:</b> Hassan</p>
    <p><b>Name:</b> ${name}</p>
  `;

  output.style.display = "block";
}
