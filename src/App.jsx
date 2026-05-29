import "./App.css";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Toaster, toast } from "react-hot-toast";
import Select from "react-select";
import {
  PhoneInput
} from "react-international-phone";

import "react-international-phone/style.css";
import countryList from "react-select-country-list";

function App() {
  const countries = useMemo(() => countryList().getData(), []);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: null,
  });

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.firstName.trim()) {
    return toast.error("First name is required");
  }

  if (!formData.lastName.trim()) {
    return toast.error("Last name is required");
  }

  if (!validateEmail(formData.email)) {
    return toast.error("Enter a valid email address");
  }

  if (!formData.phone) {
    return toast.error("Enter a valid phone number");
  }

  if (!formData.country) {
    return toast.error("Select your country");
  }

  setLoading(true);

  const submission = {
    access_key: "8eb1e134-628c-4280-a2c0-d91ba747177c",

    firstName: formData.firstName,
    lastName: formData.lastName,
    email: formData.email,
    phone: formData.phone,
    country: formData.country.label,
  };

  const response = await fetch(
    "https://api.web3forms.com/submit",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(submission),
    }
  );

  const result = await response.json();

  setLoading(false);

  if (result.success) {
    toast.success("Application submitted!");

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      country: null,
    });
  } else {
    toast.error("Submission failed");
  }
};

  return (
    <>
      <Toaster position="top-right" />

      <div className="app-bg">
        <div className="blur blur-1"></div>
        <div className="blur blur-2"></div>

        <motion.div
          className="container"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="branding compact-branding">

  <img
    src="/logo.png"
    alt="AIFAGen Labs"
    className="logo"
  />

  <div className="brand-text">

    <h1>AIFAGen Labs</h1>

    <p>
      Connect with us and be part of something amazing.
    </p>

  </div>

</div>

          <div className="card">
            <h2>Registration Form</h2>

            <p className="subtitle">
              Complete your profile and our team will contact you.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="grid">
                <div className="field">
                  <label>First Name *</label>

                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        firstName: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="field">
                  <label>Last Name *</label>

                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        lastName: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="field">
                <label>Email Address *</label>

                <input
                  type="text"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                />
              </div>

              <div className="field">
                <label>Phone Number *</label>

                <PhoneInput
                  defaultCountry="us"
                  value={formData.phone}
                  onChange={(phone) =>
                    setFormData({
                      ...formData,
                      phone,
                    })
                  }
                />
              </div>

              <div className="field">
                <label>Country *</label>

                <Select
                  options={countries}
                  placeholder="Search country..."
                  value={formData.country}
                  onChange={(selected) =>
                    setFormData({
                      ...formData,
                      country: selected,
                    })
                  }
                />
              </div>

              <button
                type="submit"
                disabled={loading}
              >
                {loading
                  ? "Submitting..."
                  : "Submit Application"}
              </button>
            </form>

            
          </div>
        </motion.div>
      </div>
    </>
  );
}

export default App;