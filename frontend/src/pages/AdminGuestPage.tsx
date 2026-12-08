import { useState } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery.ts";
import { useNavigate } from "react-router";

import "../style/AdminShared.css";
import "../style/AdminGuestPage.css";
import DatePicker from "../components/DatePicker.tsx";

function AdminGuestsPage() {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [datum, setDatum] = useState("");

  const [values, setValues] = useState({ name: "", email: "", plate: "" });
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    plate?: string;
    datum?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);
  const handleCancel = () => {
    setValues({ name: "", email: "", plate: "" });
    setDatum("");
    setErrors({});
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: name === "plate" ? value.toUpperCase() : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" })); // clear error as the user types
  };

  const validate = () => {
    const next: {
      name?: string;
      email?: string;
      plate?: string;
      datum?: string;
    } = {};
    if (!datum) next.datum = "A dátum megadása kötelező";
    if (!values.name.trim()) next.name = "A név megadása kötelező";
    if (values.email.trim() && !/^\S+@\S+\.\S+$/.test(values.email.trim()))
      next.email = "Adj meg egy érvényes e-mail címet";
    if (!values.plate.trim()) next.plate = "A rendszám megadása kötelező";
    else if (
      !/^[\p{L}\p{N}][\p{L}\p{N} .-]{0,14}[\p{L}\p{N}]$/u.test(
        values.plate.trim(),
      )
    )
      next.plate = "Adj meg egy érvényes rendszámot";
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // plate without spaces, hyphens and dots, for comparing plates on the backend
    const normalizedPlate = values.plate.replace(/[\s.-]/g, "");

    // TODO: call your backend here with the payload below,
    // using setIsLoading(true/false) around the request
    const payload = {
      datum,
      name: values.name.trim(),
      email: values.email.trim() || null, // email is optional
      plate: values.plate.trim(),
      normalizedPlate,
    };
    console.log(payload);

    setValues({ name: "", email: "", plate: "" });
    setDatum("");
  };

  return (
    <div className="admin-page">
      
      <article className="admin-container">
        
        {isDesktop && <Nav />}
        <form
          action=""
          onSubmit={handleSubmit}
          noValidate
          className="guest-form"
        >
          <h1>Új vendég</h1>
          <div className="admin-date-picker">
            <DatePicker
              value={datum}
              onChange={(value: string) => {
                setDatum(value);
                setErrors((prev) => ({ ...prev, datum: "" }));
              }}
            />
            {errors.datum && <p className="guest-form-error">{errors.datum}</p>}
          </div>
          <div className="guest-form-field">
            <input
              name="name"
              value={values.name}
              onChange={handleChange}
              placeholder="Név"
              className={`guest-form-input ${errors.name ? "guest-form-input-error" : ""}`}
            />
            {errors.name && <p className="guest-form-error">{errors.name}</p>}
          </div>

          <div className="guest-form-field">
            <input
              name="plate"
              value={values.plate}
              onChange={handleChange}
              placeholder="Rendszám"
              maxLength={16}
              autoCapitalize="characters"
              autoComplete="off"
              className={`guest-form-input ${errors.plate ? "guest-form-input-error" : ""}`}
            />
            {errors.plate && <p className="guest-form-error">{errors.plate}</p>}
          </div>

          <div className="guest-form-actions">
            <button
              type="button"
              onClick={handleCancel}
              className="guest-form-cancel"
            >
              Mégsem
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="guest-form-submit"
            >
              {isLoading ? "Mentés..." : "Mentés"}
            </button>
          </div>
        </form>
      </article>
    </div>
  );
}

function Nav() {
  const navigate = useNavigate();

  return (
    <div className="admin-nav">
      <div className="admin-nav-list">
        <button onClick={() => navigate("/admin")} className="admin-nav-button">
          Foglalások
        </button>

        <button
          onClick={() => navigate("/admin/users")}
          className="admin-nav-button"
        >
          Fiókok
        </button>

        <button
          onClick={() => navigate("/admin/parking")}
          className="admin-nav-button"
        >
          Parkolók
        </button>

        <button
          onClick={() => navigate("/admin/guests")}
          className="admin-nav-button admin-nav-button-active"
        >
          Vendégek
        </button>
      </div>
    </div>
  );
}

export default AdminGuestsPage;