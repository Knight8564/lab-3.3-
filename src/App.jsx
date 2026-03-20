import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({});
  const [selectedDept, setSelectedDept] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("UG");

  // Req 4: EXACT programs from your spec
  const programs = {
    // Undergraduate - EXACT MATCH
    "College of Engineering and Architecture": [
      "BS Architecture", "BS Chemical Engineering", "BS Civil Engineering", 
      "BS Computer Engineering", "BS Electrical Engineering", "BS Electronics Engineering", 
      "BS Industrial Engineering", "BS Mechanical Engineering"
    ],
    "College of Computer Studies": [
      "BS Computer Science", "BS Data Science and Analytics", 
      "BS Entertainment and Multimedia Computing", "BS Information Technology"
    ],
    "College of Business Education": [
      "BS Accountancy", "BS Accounting Information System", "BS Business Administration",
      "Financial Management", "Human Resource Management", 
      "Logistics and Supply Chain Management", "Marketing Management"
    ],
    "College of Arts": [
      "Bachelor of Arts in English Language", "Bachelor of Arts in Political Science"
    ],
    
    // Graduate - EXACT MATCH
    "Doctorate Degrees": [
      "Doctor in Information Technology",
      "Doctor of Engineering with Specialization in Computer Engineering",
      "Doctor of Philosophy in Computer Science"
    ],
    "Master's Degrees": [
      "Master in Information Systems", "Master in Information Technology",
      "Master in Logistics and Supply Chain Management",
      "Master of Engineering with Specialization in Civil Engineering",
      "Master of Engineering with Specialization in Computer Engineering",
      "Master of Engineering with Specialization in Electrical Engineering",
      "Master of Engineering with Specialization in Electronics Engineering",
      "Master of Engineering with Specialization in Industrial Engineering",
      "Master of Engineering with Specialization in Mechanical Engineering",
      "Master of Science in Computer Science"
    ]
  };

  const nationalities = ["American", "Australian", "Canadian", "Chinese", "Filipino", "Indian", "Indonesian", "Japanese", "Korean", "Singaporean"].sort();

  // Req 2: Year dropdown 1990-2026
  const years = Array.from({length: 37}, (_, i) => 2026 - i);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if ((name.includes("Gwa") || name.includes("grade")) && value !== "" && isNaN(value)) {
      alert("Grade must be numeric only!");
      return;
    }

    if (name === "mobile") {
      if (isNaN(value)) {
        alert("Mobile number must contain numbers only!");
        return;
      }
      if (value.length > 11) {
        alert("Mobile number cannot exceed 11 digits!");
        return;
      }
    }

    setFormData({ ...formData, [name]: value });
    if (name === "dept") setSelectedDept(value);
    if (name === "lvl") setSelectedLevel(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("🎉 Application Successfully Sent to ADEi University! Thank you for applying.");
  };

  const isAnswered = (name) => formData[name] && formData[name].trim() !== "";

  const availableDepts = selectedLevel === "UG" 
    ? ["College of Engineering and Architecture", "College of Computer Studies", "College of Business Education", "College of Arts"]
    : ["Doctorate Degrees", "Master's Degrees"];

  return (
    <div className="main-wrapper">
      <form className="enrollment-form" onSubmit={handleSubmit}>
        <header className="portal-header">
          <h1>🛡️ ADEi University</h1>
          <p>Digital Registrar Enrollment Portal</p>
        </header>

        {/* Personal Information */}
        <fieldset>
          <legend>Personal Information</legend>
          <div className="grid-4 name-grid">
            <input type="text" name="fName" placeholder="First Name *" required onChange={handleInputChange} className={isAnswered("fName") ? "answered" : "unanswered"} />
            <input type="text" name="mName" placeholder="Middle Name *" required onChange={handleInputChange} className={isAnswered("mName") ? "answered" : "unanswered"} />
            <input type="text" name="lName" placeholder="Last Name *" required onChange={handleInputChange} className={isAnswered("lName") ? "answered" : "unanswered"} />
            <input type="text" name="suffix" placeholder="Suffix (Jr/Sr/etc)" onChange={handleInputChange} className={isAnswered("suffix") ? "answered" : "unanswered"} />
          </div>
          <div className="grid-3">
            {/* Req 1: SINGLE perfect calendar icon */}
            <div className="date-input-wrapper">
              <input type="date" name="dob" required onChange={handleInputChange} className={`${isAnswered("dob") ? "answered date-answered" : "unanswered date-unanswered"}`} />
              <span className="calendar-icon">📅</span>
            </div>
            <select name="gender" required onChange={handleInputChange} className={isAnswered("gender") ? "answered" : "unanswered"}>
              <option value="">Gender *</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Non-binary">Non-binary</option>
            </select>
            <select name="nationality" required onChange={handleInputChange} className={isAnswered("nationality") ? "answered" : "unanswered"}>
              <option value="">Nationality *</option>
              {nationalities.map(nat => <option key={nat} value={nat}>{nat}</option>)}
            </select>
          </div>
          <div className="full-width-input">
            <input type="text" name="religion" placeholder="Religion *" required onChange={handleInputChange} className={isAnswered("religion") ? "answered" : "unanswered"} />
          </div>
        </fieldset>

        {/* Contact Details */}
        <fieldset>
          <legend>Contact Details</legend>
          <div className="grid-3">
            <input type="email" name="email" placeholder="Email Address *" required onChange={handleInputChange} className={isAnswered("email") ? "answered" : "unanswered"} />
            <input type="text" name="mobile" placeholder="Mobile Number (11 digits) *" maxLength="11" value={formData.mobile || ""} required onChange={handleInputChange} className={isAnswered("mobile") ? "answered" : "unanswered"} />
            <input type="tel" name="landline" placeholder="Landline (Optional)" onChange={handleInputChange} className={isAnswered("landline") ? "answered" : "unanswered"} />
          </div>
          <div className="address-grid">
            <input type="text" name="street" placeholder="Street *" required onChange={handleInputChange} className={isAnswered("street") ? "answered" : "unanswered"} />
            <input type="text" name="brgy" placeholder="Barangay *" required onChange={handleInputChange} className={isAnswered("brgy") ? "answered" : "unanswered"} />
            <input type="text" name="city" placeholder="City *" required onChange={handleInputChange} className={isAnswered("city") ? "answered" : "unanswered"} />
            <input type="text" name="prov" placeholder="Province *" required onChange={handleInputChange} className={isAnswered("prov") ? "answered" : "unanswered"} />
            <input type="text" name="zip" placeholder="Zip Code *" required onChange={handleInputChange} className={isAnswered("zip") ? "answered" : "unanswered"} />
          </div>
        </fieldset>

        {/* Academic History */}
        <fieldset>
          <legend>Academic History</legend>
          
          <div className="school-section">
            <h4>Grade School</h4>
            <div className="grid-3">
              <input type="text" name="gsName" placeholder="Grade School Name *" required onChange={handleInputChange} className={isAnswered("gsName") ? "answered" : "unanswered"} />
              <select name="gsYear" required onChange={handleInputChange} className={isAnswered("gsYear") ? "answered" : "unanswered"}>
                <option value="">Year Graduated</option>
                {years.map(year => <option key={year} value={year}>{year}</option>)}
              </select>
              <input type="text" name="gsAddr" placeholder="Grade School Address *" required onChange={handleInputChange} className={isAnswered("gsAddr") ? "answered" : "unanswered"} />
            </div>
          </div>

          <div className="school-section">
            <h4>Junior High School</h4>
            <div className="grid-3">
              <input type="text" name="jhsName" placeholder="Junior High School Name *" required onChange={handleInputChange} className={isAnswered("jhsName") ? "answered" : "unanswered"} />
              <select name="jhsYear" required onChange={handleInputChange} className={isAnswered("jhsYear") ? "answered" : "unanswered"}>
                <option value="">Year Graduated</option>
                {years.map(year => <option key={year} value={year}>{year}</option>)}
              </select>
              <input type="text" name="jhsAddr" placeholder="Junior High School Address *" required onChange={handleInputChange} className={isAnswered("jhsAddr") ? "answered" : "unanswered"} />
            </div>
          </div>

          <div className="school-section">
            <h4>Senior High School</h4>
            <div className="grid-3">
              <input type="text" name="shsName" placeholder="Senior High School Name *" required onChange={handleInputChange} className={isAnswered("shsName") ? "answered" : "unanswered"} />
              <select name="shsYear" required onChange={handleInputChange} className={isAnswered("shsYear") ? "answered" : "unanswered"}>
                <option value="">Year Graduated</option>
                {years.map(year => <option key={year} value={year}>{year}</option>)}
              </select>
              <input type="text" name="shsGwa" placeholder="Grade Average (numeric)" required onChange={handleInputChange} className={isAnswered("shsGwa") ? "answered" : "unanswered"} />
            </div>
            <div className="full-width-input">
              <input type="text" name="shsAddr" placeholder="Senior High School Address *" required onChange={handleInputChange} className={isAnswered("shsAddr") ? "answered" : "unanswered"} />
            </div>
          </div>
        </fieldset>

        {/* Req 3 & 4: Enrollment Choices - SAME PATTERN as Academic History */}
        <fieldset>
          <legend>Enrollment Choices</legend>
          <div className="enrollment-section"> {/* Req 3: Same styling as school-section */}
            <h4>Academic Level & Preferences</h4>
            <div className="radio-grid">
              <div className="radio-group">
                <label>Academic Level:</label>
                <div className="radio-options">
                  <label><input type="radio" name="lvl" value="UG" onChange={handleInputChange} required /> Undergraduate</label>
                  <label><input type="radio" name="lvl" value="Grad" onChange={handleInputChange} required /> Graduate</label>
                </div>
              </div>
              <div className="radio-group">
                <label>Semester:</label>
                <div className="radio-options">
                  <label><input type="radio" name="sem" value="1st" required /> 1st Semester</label>
                  <label><input type="radio" name="sem" value="2nd" required /> 2nd Semester</label>
                </div>
              </div>
              <div className="radio-group">
                <label>Campus:</label>
                <div className="radio-options">
                  <label><input type="radio" name="cmp" value="Manila" required /> Manila</label>
                  <label><input type="radio" name="cmp" value="QC" required /> Quezon City</label>
                </div>
              </div>
            </div>
            
            <div className="grid-2 enrollment-grid">
              <select name="dept" required onChange={handleInputChange} className={isAnswered("dept") ? "answered" : "unanswered"} disabled={!selectedLevel}>
                <option value="">College Department *</option>
                {availableDepts.map(dept => <option key={dept} value={dept}>{dept}</option>)}
              </select>
              <select name="prog" required disabled={!selectedDept} className={isAnswered("prog") ? "answered" : "unanswered"}>
                <option value="">Degree Program *</option>
                {selectedDept && programs[selectedDept]?.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
        </fieldset>

        <button type="submit" className="submit-btn">🚀 Submit Registration</button>
      </form>
    </div>
  );
}

export default App;