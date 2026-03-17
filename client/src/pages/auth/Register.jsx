import React, { useState } from "react";
import "../../assets/css/style1.css";

const Register = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    branch: "",
    cgpa: "",
    graduation_year: "",
    profileImage: null,
    resumeFile: null,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.full_name.trim()) newErrors.full_name = "Full Name required";
    if (!formData.email.match(/^[^ ]+@[^ ]+\.[a-z]{2,}$/))
      newErrors.email = "Invalid Email";
    if (
      !formData.password.match(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/
      )
    )
      newErrors.password =
        "Password must have uppercase, lowercase, number & special char";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    if (!formData.profileImage) newErrors.profileImage = "Upload profile image";
    if (!formData.resumeFile) newErrors.resumeFile = "Upload resume";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const form = new FormData();
      Object.keys(formData).forEach((key) => form.append(key, formData[key]));

      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        body: form,
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Registration failed");

      alert("Registration successful! Please login.");
      window.location.href = "/login";
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Create Account</h1>
        <p className="subtitle">Join the Placement Portal</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              placeholder="Enter full name"
            />
            {errors.full_name && <small className="error">{errors.full_name}</small>}
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
            />
            {errors.email && <small className="error">{errors.email}</small>}
          </div>

          <div className="input-group password-wrapper">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create password"
            />
            {errors.password && <small className="error">{errors.password}</small>}
          </div>

          <div className="input-group password-wrapper">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
            />
            {errors.confirmPassword && <small className="error">{errors.confirmPassword}</small>}
          </div>

          <div className="input-group">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Branch</label>
            <input
              type="text"
              name="branch"
              value={formData.branch}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>CGPA</label>
            <input
              type="number"
              name="cgpa"
              value={formData.cgpa}
              onChange={handleChange}
              step="0.01"
            />
          </div>

          <div className="input-group">
            <label>Graduation Year</label>
            <input
              type="number"
              name="graduation_year"
              value={formData.graduation_year}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Profile Image</label>
            <input type="file" name="profileImage" onChange={handleChange} />
            {errors.profileImage && <small className="error">{errors.profileImage}</small>}
          </div>

          <div className="input-group">
            <label>Resume (PDF/DOC/DOCX)</label>
            <input type="file" name="resumeFile" onChange={handleChange} />
            {errors.resumeFile && <small className="error">{errors.resumeFile}</small>}
          </div>

          <button type="submit">Register</button>
        </form>

        <p className="signup-link">
          Already have an account? <a href="/login">Login here</a>
        </p>
      </div>
    </div>
  );
};

export default Register;