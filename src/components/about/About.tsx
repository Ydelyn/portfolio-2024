import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";

import profile from "../../assets/profile.png";
import { TextDecrypt } from "../content/TextDecrypt";

import "./About.css";

export const About = () => {
  const { t } = useTranslation("common");

  return (
    <section id="about">
      <Container component="main" maxWidth="md" sx={{ margin: "auto", marginTop: "3em" }}>
        <div className="about">
          <div className="_img">
            <div
              style={{
                background: `url(${profile})`,
                backgroundSize: "contain",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                position: "absolute",
                width: "100%",
                height: "100%",
              }}
            />
          </div>
          <div className="_content_wrapper">
            <Typography component="h2" variant="h5">
              <TextDecrypt text={t("about.greetings")} />
            </Typography>
            <p className="aboutme">{t("about.aboutme")}</p>
            <a href="#contact" className="contact-btn">
              <i className="fas fa-terminal" />
              <Typography component="span"> {t("about.contact")}</Typography>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};
