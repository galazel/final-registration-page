let main = document.querySelector('.main-container')
function educationPage()
{
    let info1 =
    {
            firstName : document.getElementById('firstname').value,
            middleName : document.getElementById('middle').value,
            lastName : document.getElementById('lastname').value,
            birthdate : document.getElementById('birthdate').value,
            gender : document.querySelector('input[name="gender"]:checked').value,
            phone : document.getElementById('phone').value,
            email : document.getElementById('email').value,
            address : document.getElementById('street-address').value,
            city : document.getElementById('city').value,
            language : document.querySelector('input[name="language"]:checked').value,
            state : document.getElementById('state').value,
            zip : document.getElementById('zip').value
    }
    localStorage.setItem("information1",JSON.stringify(info1))
    main.innerHTML = `
        <div class="title-container">
            <h1>Education</h1>
        </div>
        <div class="information-container">
            <table>
                <tr>
                    <td><label for = "highschool">High School or Equivalent Name</label></td>
                    <td><label for = "graduation-date">Graduation Date</label></td>                    
                </tr>
                <tr>
                    <td><input type = "text" name = "highschool" id = "highschool"required></td>
                    <td><input type = "date" name = "graduation-date" id = "graduation-date"required></td>                   
                </tr>
                <tr>
                    <td><label for = "school-address">School Address</label></td>                 
                </tr>
                <tr>
                    <td><input type = "text" name = "school-address" id = "street-address" placeholder = "Street Address" required></td>
                </tr>
                <tr>
                    <td><input type = "text" name = "school-address" id = "school-city" placeholder = "City" required></td>
                    <td><input type = "text" name = "school-address" id = "school-state" placeholder = "State/Province" required></td>                   
                </tr>
            </table>        
        </div>
      </div>
        <div class = "button-container-next-page">     
         <button class="next" onclick="introPage()">Previous</button>
         <button class="submit">Submit Form</button>
        </div>
    `
    let info = JSON.parse(localStorage.getItem('information2'))
    if(info)
    {
        document.getElementById('highschool').value = info.highschool
        document.getElementById('graduation-date').value = info.graduationDate
        document.getElementById('street-address').value = info.schoolStreetAdd
        document.getElementById('school-city').value = info.schoolCity
        document.getElementById('school-state').value = info.schoolState
    }
    document.querySelector('.submit').addEventListener('click',()=>{

        const info2 = 
        {
            highschool : document.getElementById('highschool').value,
            graduationDate : document.getElementById('graduation-date').value,
            schoolStreetAdd : document.getElementById('street-address').value,
            schoolCity : document.getElementById('school-city').value,
            schoolState : document.getElementById('school-state').value,
        }
        localStorage.setItem('information2',JSON.stringify(info2))
        submitForm()
    })
}
function introPage()
{
    const info2 = 
    {
        highschool : document.getElementById('highschool').value,
        graduationDate : document.getElementById('graduation-date').value,
        schoolStreetAdd : document.getElementById('street-address').value,
        schoolCity : document.getElementById('school-city').value,
        schoolState : document.getElementById('school-state').value,
    }
    
    localStorage.setItem('information2',JSON.stringify(info2))
    
    main.innerHTML = `
        <div class="title-container">
        <h1>Harvard University Admission Form</h1>
        <p>Enter your admission information below</p>
      </div>
      <div class="information-container">
        <table>
          <tr>
            <td><label for="name" name="name" id="name">Name</label></td>
          </tr>
          <tr>
            <td>
              <input
                type="text"
                name="name"
                id="firstname"
                placeholder="First Name"
                required
              />
            </td>
            <td>
              <input
                type="text"
                name="name"
                id="middle"
                placeholder="Middle Name"
                required
              />
            </td>
            <td>
              <input
                type="text"
                name="name"
                id="lastname"
                placeholder="Last Name"
                required
              />
            </td>
          </tr>
          <tr>
            <td>
              <label for="birthdate" name="birthdate" id="birthdate"
                >Birth Date</label
              >
            </td>
          </tr>
          <tr>
            <td>
              <input type="date" placeholder="birthdate" id="birthdate" required/>
            </td>
          </tr>
          <tr>
            <td><label for="gender" name="gender">Gender</label></td>
          </tr>
          <tr>
            <td>
              <input type="radio" name="gender" id="gender" value="male" required/>
              <label for="gender">Male</label>
              <input type="radio" name="gender" id="gender" value="female"required />
              <label for="gender">Female</label>
            </td>
          </tr>
          <tr>
            <td><label for="phone">Phone</label></td>
            <td><label for="email">E-mail Address</label></td>
          </tr>
          <tr>
            <td>
              <input
                type="text"
                name="phone"
                placeholder="09686168340"
                id="phone"
                required
              />
            </td>
            <td>
              <input
                type="email"
                name="email"
                placeholder="ex: glyzelgalagar@gmail.com"
                id="email"
                required
              />
            </td>
          </tr>
          <tr>
            <td>
              <label for="street-address">Street Address</label>
            </td>
          </tr>
          <tr>
            <td>
              <input type="text" name="street-address" id="street-address" required/>
            </td>
          </tr>
          <tr>
            <td><label for="city">City</label></td>
            <td><label for="state-province">State/Province</label></td>
          </tr>
          <tr>
            <td><input type="text" name="city" id="city" required/></td>
            <td><input type="text" name="state-province" id="state"required /></td>
          </tr>
          <tr>
            <td><label for="zip">Postal/Zip Code</label></td>
          </tr>
          <tr>
            <td><input type="text" name="zip" id="zip" required/></td>
          </tr>
          <tr>
            <td>
              <label for="do-you-speak-eng"
                >Do you speak any languages other than English</label
              >
            </td>
          </tr>
          <tr>
            <td>
              <input type="radio" name="language" id="language" value="yes" required/>
              <label for="language">Yes</label>
              <input type="radio" name="language" id="language" value="no"required />
              <label for="language">No</label>
            </td>
          </tr>
        </table>
      </div>
      <div class="button-container">
        <button class="next" onclick="educationPage()">Next</button>
      </div>
    </div>  
    `
    let storedInfo = JSON.parse(localStorage.getItem("information1"))  
    document.getElementById('firstname').value = storedInfo.firstName
    document.getElementById('middle').value = storedInfo.middleName
    document.getElementById('lastname').value = storedInfo.lastName
    document.getElementById('birthdate').value = storedInfo.birthdate
    document.querySelector(`input[name="gender"][value="${storedInfo.gender}"]`).checked = true
    document.getElementById('phone').value = storedInfo.phone
    document.getElementById('email').value = storedInfo.email
    document.getElementById('street-address').value = storedInfo.address
    document.getElementById('city').value = storedInfo.city
    document.querySelector(`input[name="language"][value="${storedInfo.language}"]`).checked = true
    document.getElementById('state').value = storedInfo.state,
    document.getElementById('zip').value = storedInfo.zip

}
function submitForm()
{
    let information1 = JSON.parse(localStorage.getItem("information1"))  
    let information2 = JSON.parse(localStorage.getItem("information2"))  
    const contactInformation = 
    `
     Contact Information \n
     FirstName: ${information1.firstName}\n
     MiddleName: ${information1.middleName}\n
     LastName: ${information1.lastName}\n
     Birthdate: ${information1.birthdate}\n
     Gender: ${information1.gender}\n
     Phone: ${information1.phone}\n
     Email: ${information1.email}\n
     Street Address: ${information1.address}\n
     City: ${information1.city}\n
     Language: ${information1.language}\n
     State: ${information1.state}\n
     Zip Code: ${information1.zip}\n
    `
    const educationBackground = 
    `
     Educational Background \n
     Previous High School: ${information2.highschool}\n
     Graduation Date: ${information2.graduationDate}\n
     School Address: ${information2.schoolStreetAdd}\n
     City: ${information2.schoolCity}\n
     State: ${information2.schoolState}\n
    `
    main.innerHTML = 
    `
        <div class="title-container">
            <h1>Thank you for registering!</h1>
        </div>
        <div class="information-container">
            <h2>Contact Information</h2>
                <ul>
                    <li>Previous High School: ${information2.highschool}</li>
                    <li>Graduation Date: ${information2.graduationDate}</li>
                    <li>School Address: ${information2.schoolStreetAdd}</li>
                    <li>City: ${information2.schoolCity}</li>
                    <li>State: ${information2.schoolState}</li>
                </ul>
            <h3>Educational Background</h3>
                 <ul>
                    <li>FirstName:${information1.firstName}</li>
                    <li>MiddleName: ${information1.middleName}</li>
                    <li>LastName: ${information1.lastName}</li>
                    <li>Birthdate: ${information1.birthdate}</li>
                    <li>Gender: ${information1.gender}</li>
                    <li>Phone: ${information1.phone}</li>
                    <li>Email: ${information1.email}</li>
                   
                </ul>
        </div>       
        <div class = "button-container-next-page">     
            <button class="next" onclick="ok()">Ok</button>
        </div>
    `
}

function ok()
{
    localStorage.removeItem('information1')
    localStorage.removeItem('information2')
     main.innerHTML = `
        <div class="title-container">
        <h1>Harvard University Admission Form</h1>
        <p>Enter your admission information below</p>
      </div>
      <div class="information-container">
        <table>
          <tr>
            <td><label for="name" name="name" id="name">Name</label></td>
          </tr>
          <tr>
            <td>
              <input
                type="text"
                name="name"
                id="firstname"
                placeholder="First Name"
                required
              />
            </td>
            <td>
              <input
                type="text"
                name="name"
                id="middle"
                placeholder="Middle Name"
                required
              />
            </td>
            <td>
              <input
                type="text"
                name="name"
                id="lastname"
                placeholder="Last Name"
                required
              />
            </td>
          </tr>
          <tr>
            <td>
              <label for="birthdate" name="birthdate" id="birthdate"
                >Birth Date</label
              >
            </td>
          </tr>
          <tr>
            <td>
              <input type="date" placeholder="birthdate" id="birthdate" required/>
            </td>
          </tr>
          <tr>
            <td><label for="gender" name="gender">Gender</label></td>
          </tr>
          <tr>
            <td>
              <input type="radio" name="gender" id="gender" value="male" required/>
              <label for="gender">Male</label>
              <input type="radio" name="gender" id="gender" value="female"required />
              <label for="gender">Female</label>
            </td>
          </tr>
          <tr>
            <td><label for="phone">Phone</label></td>
            <td><label for="email">E-mail Address</label></td>
          </tr>
          <tr>
            <td>
              <input
                type="text"
                name="phone"
                placeholder="09686168340"
                id="phone"
                required
              />
            </td>
            <td>
              <input
                type="email"
                name="email"
                placeholder="ex: glyzelgalagar@gmail.com"
                id="email"
                required
              />
            </td>
          </tr>
          <tr>
            <td>
              <label for="street-address">Street Address</label>
            </td>
          </tr>
          <tr>
            <td>
              <input type="text" name="street-address" id="street-address" required/>
            </td>
          </tr>
          <tr>
            <td><label for="city">City</label></td>
            <td><label for="state-province">State/Province</label></td>
          </tr>
          <tr>
            <td><input type="text" name="city" id="city" required/></td>
            <td><input type="text" name="state-province" id="state"required /></td>
          </tr>
          <tr>
            <td><label for="zip">Postal/Zip Code</label></td>
          </tr>
          <tr>
            <td><input type="text" name="zip" id="zip" required/></td>
          </tr>
          <tr>
            <td>
              <label for="do-you-speak-eng"
                >Do you speak any languages other than English</label
              >
            </td>
          </tr>
          <tr>
            <td>
              <input type="radio" name="language" id="language" value="yes" required/>
              <label for="language">Yes</label>
              <input type="radio" name="language" id="language" value="no"required />
              <label for="language">No</label>
            </td>
          </tr>
        </table>
      </div>
      <div class="button-container">
        <button class="next" onclick="educationPage()">Next</button>
      </div>
    </div>  
    `
}