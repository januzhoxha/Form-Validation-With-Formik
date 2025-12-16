import React from "react";
import { useFormik } from "formik";
import "./Form.css";

export default function Form() {

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      company: "",
      email: "",
      phoneCode: "+383",
      phoneNumber: "",
      subject: "",
      customer: ""
    },

    validate: (values) => {
      const errors = {};

      if (!values.firstName) errors.firstName = "First name is required";
      if (!values.lastName) errors.lastName = "Last name is required";
      if (!values.company) errors.company = "Company is required";

      if (!values.email) {
        errors.email = "Email is required";
      } else if (
        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
      ) {
        errors.email = "Invalid email";
      }

      if (!values.phoneNumber) {
        errors.phoneNumber = "Phone number required";
      } else if (!/^[0-9]+$/.test(values.phoneNumber)) {
        errors.phoneNumber = "Only numbers allowed";
      }

      if (!values.subject) errors.subject = "Subject required";
      if (!values.customer) errors.customer = "Please choose an option";

      return errors;
    },

    onSubmit: (values) => {
      console.log("SUBMITTED:", values);
      alert("Form submitted!");
    }
  });

  return (
    <div className="form">
      <form onSubmit={formik.handleSubmit}>
        <h1>EVENT REGISTRATION FORM</h1>

        <div className="form-name">
          <label>Name</label>
          <input
            type="text"
            name="firstName"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.firstName}
          />
          {formik.touched.firstName && formik.errors.firstName && (
            <p>{formik.errors.firstName}</p>
          )}

          <input
            type="text"
            name="lastName"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.lastName}
          />
          {formik.touched.lastName && formik.errors.lastName && (
            <p>{formik.errors.lastName}</p>
          )}
        </div>

        <div className="form-company">
          <label>Company</label>
          <input
            type="text"
            name="company"
            onChange={formik.handleChange}//Qikjo po ma ndrron krejt layoutin
            onBlur={formik.handleBlur}
            value={formik.values.company}
          />
          {formik.touched.company && formik.errors.company && (
            <p>{formik.errors.company}</p>
          )}
        </div>

        <div className="email">
          <label>Email</label>
          <input
            type="text"
            name="email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
          />
          {formik.touched.email && formik.errors.email && (
            <p>{formik.errors.email}</p>
          )}
        </div>

        <div className="phone">
          <label>Phone</label>
          <input
            type="text"
            name="phoneCode"
            value={formik.values.phoneCode}
            disabled
          />
          <input
            type="text"
            name="phoneNumber"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.phoneNumber}
          />
          {formik.touched.phoneNumber && formik.errors.phoneNumber && (
            <p>{formik.errors.phoneNumber}</p>
          )}
        </div>

        <div className="subject">
          <label>Subject</label>
          <input
            list="Subject"
            name="subject"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.subject}
          />
          {formik.touched.subject && formik.errors.subject && (
            <p>{formik.errors.subject}</p>
          )}
          <datalist id="Subject">
            <option value="Subject1" />
            <option value="Subject2" />
            <option value="Subject3" />
          </datalist>
        </div>

        <div className="radi">
          <label>Are you an existing Customer?</label>
          <div className="choices">
            <label>
              <input
                type="radio"
                name="customer"
                value="yes"
                checked={formik.values.customer === "yes"}
                onChange={formik.handleChange}
              />
              Yes
            </label>

            <label>
              <input
                type="radio"
                name="customer"
                value="no"
                checked={formik.values.customer === "no"}
                onChange={formik.handleChange}
              />
              No
            </label>
          </div>
          {formik.touched.customer && formik.errors.customer && (
            <p>{formik.errors.customer}</p>
          )}
        </div>

        <div className="sendIt">
          <button type="submit">REGISTER</button>
        </div>
      </form>
    </div>
  );
}
