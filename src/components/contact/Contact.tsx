import type { SubmitEvent } from "react";
import emailjs from "@emailjs/browser";
import Container from "@mui/material/Container";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";

import { TextDecrypt } from "../content/TextDecrypt";

import "./Contact.css";

const styleChamp = { width: "100%", marginBottom: "2rem" };

export const Contact = () => {
  const { i18n, t } = useTranslation("common");

  const sendEmail = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formulaire = event.currentTarget;
    const template = i18n.language === "en" ? "template_h7675fo" : "template_xcmkpsg";

    emailjs.sendForm("service_yk2p49j", template, formulaire, "H3Fch4utunMSMloOb").then(
      (result) => {
        console.log(result.text);
      },
      (error) => {
        console.log(error.text);
      }
    );
    Swal.fire({
      position: "center",
      icon: "success",
      title: t("contact.title"),
      showConfirmButton: false,
      timer: 1500,
    });
    formulaire.reset();
  };

  return (
    <section id="contact">
      <Container component="main" maxWidth="md" sx={{ margin: "3em auto" }}>
        <div className="contact">
          <div className="_form_wrapper">
            <form onSubmit={sendEmail} style={{ width: "100%" }}>
              <TextField
                id="outlined-name-input"
                label={t("contact.label_name")}
                type="text"
                size="small"
                variant="filled"
                name="name"
                sx={styleChamp}
                required
              />
              <TextField
                id="outlined-password-input"
                label={t("contact.label_email")}
                type="email"
                size="small"
                variant="filled"
                name="email"
                sx={styleChamp}
                required
              />
              <TextField
                id="outlined-password-input"
                label="Message"
                size="small"
                multiline
                minRows={5}
                variant="filled"
                name="message"
                sx={styleChamp}
                required
              />
              <button type="submit" value="Send" className="submit-btn">
                <i className="fas fa-terminal" />
                <Typography component="span"> {t("contact.submit")}</Typography>
              </button>
            </form>
          </div>
          <div className="contact_text">
            <h2 className="contact_msg">
              <TextDecrypt text={t("contact.greetings")} />
            </h2>
          </div>
        </div>
      </Container>
    </section>
  );
};
